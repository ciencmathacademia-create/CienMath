/** Presentación del resultado; el correo no condiciona la reserva registrada. */
export function reservationConfirmation(remote, notification) {
  if (!remote) return { status: 'El cupo quedó reservado en este navegador.', notice: 'No se enviaron correos reales.' };
  const status = 'Tu reservación quedó registrada en CienMath.';
  const { attempted, failed } = notification || {};
  let notice = 'No se pudo verificar el estado de los correos. Tu reservación sigue confirmada.';
  if (Number.isInteger(attempted) && Number.isInteger(failed) && attempted >= 0 && failed >= 0) {
    if (attempted === 2 && failed === 0) notice = 'Se procesaron los avisos por correo para el estudiante y el profesor. Revisá tu bandeja de entrada.';
    else if (failed > 0 || attempted < 2) notice = 'Uno o más avisos por correo no pudieron enviarse o confirmarse. Tu reservación sigue confirmada.';
  }
  return { status, notice };
}
