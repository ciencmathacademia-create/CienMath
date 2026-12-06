import { subjectId, subjectLabels, subjectLabel } from './subjects.js';
/** Servicios privados de personal: nunca utiliza un perfil local como credencial. */
import { BACKEND_URL, backendEnabled } from './backend-config.js';
import { createBackendClient } from './backend-client.js';

export function normalizeTeacher(record) {
  if (!record || !record.id) throw new Error('Registro de profesor inválido');
  return { ...record, id: String(record.id),
    subjects: subjectLabels(record.subjects),
    active: record.active === true || String(record.active).toLowerCase() === 'true' };
}
export function normalizeClass(record) {
  if (!record || !record.id || !record.teacherId) throw new Error('Registro de clase inválido');
  const bool = v => v === true || String(v).toLowerCase() === 'true';
  return { ...record, id: String(record.id), teacherId: String(record.teacherId),
    date: String(record.date), start: String(record.start), end: String(record.end),
    published: bool(record.published), booked: bool(record.booked), group: bool(record.group),
    online: bool(record.online), bachillerato: bool(record.bachillerato),
    enrolled: Number(record.enrolled) || 0, capacity: Number(record.capacity) || 1 };
}
async function request({ action, data, idToken }) {
  if (!backendEnabled()) throw new Error('Backend sin configurar');
  if (typeof idToken !== 'string' || !idToken) throw new Error('Iniciá sesión con Google para administrar CienMath');
  const response = await fetch(BACKEND_URL, {
    method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, data, idToken }), redirect: 'follow'
  });
  if (!response.ok) throw new Error(`Servidor no disponible (${response.status})`);
  return response.json();
}
const client = createBackendClient({ request });
export const staffBackendEnabled = backendEnabled;
export const staffApi = Object.freeze({
  me: token => client.me(token),
  teachers: async token => (await client.listTeachers(token)).map(normalizeTeacher),
  saveTeacher: async (data, token) => normalizeTeacher(await client.saveTeacher({...data, subjects: data.subjects.map(subjectId)}, token)),
  setTeacherActive: async (id, active, token) => normalizeTeacher(await client.setTeacherActive(id, active, token)),
  deleteTeacher: (id, token) => client.deleteTeacher(id, token),
  calendarSnapshot: async (teacherId, token) => { const result = await client.calendarSnapshot(teacherId, token); return { classes: result.classes.map(normalizeClass), revision: result.revision }; },
  calendarSync: (data, token) => client.calendarSync(data, token),
  classes: async token => (await client.listClasses(token)).map(normalizeClass),
  saveClass: (data, token) => client.saveClass(data, token),
  removeClass: (id, token) => client.removeClass(id, token),
  cancelClassReservations: async (classId, expectedEnrolled, token) => {
    const result = await request({action:'reservations.cancelClass', data:{classId, expectedEnrolled}, idToken:token});
    if (!result || result.ok !== true) throw new Error(result?.error || 'No se pudieron cancelar las reservaciones');
    return result.data;
  },
  reservations: async token => (await client.listReservations(token)).map(r=>({...r,subject:subjectLabel(r.subject)}))
});
