/** Identidad de personal: Google Identity Services, verificada en Apps Script.
 * Nunca se usa el selector local como credencial cuando el backend está habilitado.
 */
import { GOOGLE_CLIENT_ID, staffLoginEnabled } from './backend-config.js';
import { staffApi } from './staff-backend.js';
const KEY = 'cienmath.staff.google.token.v1';
export function staffToken() { try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; } }
export function endStaffSession() { try { sessionStorage.removeItem(KEY); } catch {} }
export async function verifiedStaff() {
  const token = staffToken();
  if (!token) throw new Error('Iniciá sesión con Google');
  try { return await staffApi.me(token); }
  catch (error) { endStaffSession(); throw error; }
}
function loadGIS() {
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client'; script.async = true;
    script.onload = () => resolve(); script.onerror = () => reject(new Error('No se pudo cargar el inicio de sesión de Google'));
    document.head.append(script);
  });
}
export async function renderGoogleLogin(container, onSuccess, onError) {
  if (!staffLoginEnabled()) throw new Error('Configurá GOOGLE_CLIENT_ID y BACKEND_URL de la cuenta del cliente');
  await loadGIS();
  window.google.accounts.id.initialize({client_id: GOOGLE_CLIENT_ID, callback: async response => {
    try {
      const token = String(response.credential || '');
      const user = await staffApi.me(token); // servidor valida identidad y rol
      sessionStorage.setItem(KEY, token);
      onSuccess(user);
    } catch (error) { endStaffSession(); onError(error); }
  }});
  window.google.accounts.id.renderButton(container, {theme:'outline', size:'large', text:'signin_with', width:260});
}
