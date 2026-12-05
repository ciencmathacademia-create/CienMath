import { loadTeachers } from './teacher-repository.js';
import { listAccessProfiles, profileDestination } from './access-service.js';
import { startDemoSession, currentDemoProfile } from './demo-session.js';
import { backendEnabled } from './backend-config.js';
import { renderGoogleLogin, verifiedStaff } from './staff-auth.js';
if (backendEnabled()) {
  const form = document.getElementById('access-form');
  form.replaceChildren();
  const title = document.createElement('p'); title.textContent = 'Ingresá con la cuenta Google autorizada por CienMath.';
  const login = document.createElement('div');
  const status = document.createElement('p'); status.id = 'access-feedback'; status.setAttribute('role','status');
  form.append(title, login, status);
  document.querySelector('.access-intro').textContent = 'Acceso seguro para profesores y administración.';
  document.querySelector('.access-notice').textContent = 'Solo las cuentas autorizadas por la academia pueden ingresar.';
  const go = () => { location.href = 'panel.html'; };
  verifiedStaff().then(go).catch(() => {});
  renderGoogleLogin(login, go, error => { status.textContent = error.message; })
    .catch(error => { status.textContent = error.message; });
} else {
/** CienMath · Pantalla de acceso: solo presentación y navegación. */
const select = document.getElementById('access-profile');
const profiles = listAccessProfiles(loadTeachers());
select.add(new Option('Seleccioná un perfil…', ''));
for (const p of profiles) select.add(new Option(`${p.name} · ${p.role === 'admin' ? 'Administrador' : 'Profesor'}`, p.id));
const active = currentDemoProfile();
if (active) select.value = active.id;
document.getElementById('access-form').addEventListener('submit', event => {
  event.preventDefault();
  try { const profile = startDemoSession(select.value); location.href = profileDestination(profile); }
  catch (error) { document.getElementById('access-feedback').textContent = error.message; }
});

}
