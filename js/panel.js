/** Panel administrativo · presentación de los registros de reserva. */
import { ADMIN_ID } from './teacher-repository.js';
import { currentDemoProfile, endDemoSession } from './demo-session.js';
import { canManageTeachers } from './access-service.js';
import { listReservations } from './reservation-service.js';
import { pretty, clock, minutes } from './schedule.js';
import { backendEnabled } from './backend-config.js';
import { staffApi } from './staff-backend.js';
import { staffToken, verifiedStaff, endStaffSession } from './staff-auth.js';
const remote = backendEnabled();
const profile = remote ? null : currentDemoProfile();
if (remote) {
  document.querySelectorAll('.panel-warning, .panel-smallprint').forEach(element => element.remove());
}
if (!remote && !profile) { location.replace('acceso.html'); throw new Error('Seleccioná un perfil de demostración.'); }
if (!remote) document.body.style.visibility = 'visible';
function showPanel(user, reservations = [], classes = [], teachers = []) {
const isAdmin = user.role === 'admin' && (remote || canManageTeachers(user));
const profile = user;

const teacherMode = document.getElementById('panel-teacher-mode');
const adminMode = document.getElementById('panel-admin-mode');
adminMode.hidden = !isAdmin;
teacherMode.hidden = isAdmin;
if (!isAdmin) {
  document.title = 'CienMath | Panel del profesor';
  document.getElementById('panel-role-label').textContent = 'Profesor';
  document.getElementById('panel-teacher-name').textContent = profile.name;
  document.getElementById('panel-teacher-calendar').href = `horarios.html?profesor=${encodeURIComponent(profile.id)}`;
} else {
  document.getElementById('panel-my-calendar').href = `horarios.html?profesor=${encodeURIComponent(remote ? profile.id : ADMIN_ID)}`;
}
document.getElementById('panel-logout').onclick = () => { if (remote) endStaffSession(); else endDemoSession(); location.href = 'index.html'; };
if (isAdmin) {
const rows = (remote ? reservations : listReservations()).slice().reverse();
document.getElementById('panel-reservation-count').textContent = `${rows.length} registro${rows.length === 1 ? '' : 's'}`;
document.getElementById('panel-reservation-empty').hidden = rows.length > 0;
const tbody = document.getElementById('panel-reservation-list');
for (const r of rows) {
 const lesson = classes.find(c => String(c.id) === String(r.classId));
 const teacher = teachers.find(t => String(t.id) === String(r.teacherId));
 const tr = document.createElement('tr');
 for (const value of [r.id, r.name, r.teacherName || teacher?.name || '', `${r.subject}${r.grade === 'bachillerato' || r.bachillerato ? ' · Bachillerato' : ''}`, `${pretty(r.date || lesson?.date || '')} · ${clock(typeof (r.start ?? lesson?.start) === 'number' ? (r.start ?? lesson?.start) : minutes(r.start ?? lesson?.start ?? '00:00'))}`, remote ? 'Confirmada' : 'Confirmada · Local']) {
   const td = document.createElement('td'); td.textContent = value; tr.append(td);
 }
 tbody.append(tr);
}
}

}
if (remote) {
  verifiedStaff().then(async user => {
    const [reservations, classes, teachers] = await Promise.all([
      staffApi.reservations(staffToken()), staffApi.classes(staffToken()), staffApi.teachers(staffToken())
    ]);
    showPanel(user, reservations, classes, teachers);
    document.body.style.visibility = 'visible';
  }).catch(error => { alert(error.message); location.replace('acceso.html'); });
} else showPanel(profile);
