import { subjectId, subjectLabels } from './subjects.js';
/** Adaptador público aislado de la interfaz. Nunca convierte un fallo remoto en una reserva local. */
import { BACKEND_URL, backendEnabled } from './backend-config.js';
import { createBackendClient } from './backend-client.js';
import { loadStudentCatalog } from './student-data.js';
import { reserveDemoClass } from './reservation-service.js';

// El calendario y las confirmaciones consumen minutos desde medianoche.
function toMinutes(value) {
  if (Number.isInteger(value) && value >= 0 && value <= 1440) return value;
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(value));
  if (match) {
    const h = Number(match[1]), m = Number(match[2]);
    if (m < 60 && (h < 24 || (h === 24 && m === 0))) return h * 60 + m;
  }
  throw new Error('El servidor devolvió una hora inválida');
}

export function normalizePublicCatalog(payload) {
  if (!payload || !Array.isArray(payload.teachers) || !Array.isArray(payload.classes)) {
    throw new Error('El servidor devolvió un catálogo inválido');
  }
  const teachers = payload.teachers.map(t => ({ ...t, id: String(t.id), active: true,
    subjects: subjectLabels(t.subjects) }));
  const activeIds = new Set(teachers.map(t => t.id));
  const classes = payload.classes.filter(c => c.published && activeIds.has(String(c.teacherId)))
    .map(c => ({ ...c, id: String(c.id), teacherId: String(c.teacherId),
      date: String(c.date), start: toMinutes(c.start), end: toMinutes(c.end),
      enrolled: Number(c.enrolled) || 0, capacity: Number(c.capacity) || 1 }));
  return { teachers, classes };
}

async function request({ action, data }) {
  const url = new URL(BACKEND_URL);
  let response;
  if (action === 'publicClasses') {
    url.searchParams.set('action', action);
    response = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
  } else {
    response = await fetch(url.toString(), { method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, data }), redirect: 'follow' });
  }
  if (!response.ok) throw new Error(`No se pudo contactar el servidor (${response.status})`);
  return response.json();
}
const api = createBackendClient({ request });
export const studentBackendEnabled = backendEnabled;
export async function fetchStudentCatalog() {
  return backendEnabled() ? normalizePublicCatalog(await api.publicClasses()) : loadStudentCatalog();
}
export async function submitStudentReservation(data) {
  if (!backendEnabled()) return reserveDemoClass(data);
  const reservation = await api.reserve({...data, subject:subjectId(data.subject)});
  return { ...reservation, start: toMinutes(reservation.start), end: toMinutes(reservation.end) };
}
