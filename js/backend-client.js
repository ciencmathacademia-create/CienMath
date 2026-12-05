/** CienMath · Contrato de transporte, sin dependencia de la interfaz.
 * No activa llamadas reales hasta configurar el endpoint del cliente.
 * El transporte debe comprobarse con Apps Script antes de conectarlo a las vistas.
 */
export function createBackendClient({ request }) {
  if (typeof request !== 'function') throw new TypeError('Se requiere un transporte de API');
  async function call(action, data = {}, idToken = '') {
    const response = await request({ action, data, idToken });
    if (!response || response.ok !== true) {
      throw new Error(response?.error || 'No se pudo completar la operación');
    }
    return response.data;
  }
  return Object.freeze({
    publicClasses: () => call('publicClasses'),
    reserve: (data) => call('reserve', data),
    me: (token) => call('me', {}, token),
    listTeachers: (token) => call('teachers.list', {}, token),
    saveTeacher: (data, token) => call('teachers.save', data, token),
    setTeacherActive: (id, active, token) => call('teachers.active', { id, active }, token),
    deleteTeacher: (id, token) => call('teachers.delete', { id }, token),
    listClasses: (token) => call('classes.list', {}, token),
    calendarSnapshot: (teacherId, token) => call('classes.snapshot', { teacherId }, token),
    calendarSync: (data, token) => call('classes.sync', data, token),
    saveClass: (data, token) => call('classes.save', data, token),
    removeClass: (id, token) => call('classes.remove', { id }, token),
    listReservations: (token) => call('reservations.list', {}, token)
  });
}
