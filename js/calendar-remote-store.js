/** Adaptador de calendario remoto. Mantiene las operaciones sincrónicas de la UI
 * y confirma en Sheets un único lote por interacción. Nunca usa localStorage.
 * Mientras se guarda, bloquea nuevas interacciones; ante error recarga datos.
 */
export function installRemoteCalendarStore(store, {teacherId, revision, sync, onError}) {
  const formatTime = v => typeof v === 'number' ? `${String(Math.floor(v/60)).padStart(2,'0')}:${String(v%60).padStart(2,'0')}` : String(v);
  const toMinutes = v => typeof v === 'number' ? v : Number(String(v).slice(0,2))*60+Number(String(v).slice(3));
  let scheduled = false, saving = false, failed = false;
  const veil = document.createElement('div');
  veil.setAttribute('role','status'); veil.setAttribute('aria-live','polite');
  veil.textContent = 'Guardando cambios en CienMath…';
  Object.assign(veil.style, {position:'fixed',inset:'0',zIndex:'99999',background:'rgba(0,0,0,.50)',color:'#fff',display:'none',placeItems:'center',fontSize:'1.2rem',fontWeight:'600',textAlign:'center',padding:'24px'});
  document.body.append(veil);
  const show = value => {veil.style.display = value ? 'grid' : 'none';};
  async function commit() {
    scheduled = false;
    if(failed || saving) return;
    saving = true;
    show(true);
    try {
      const result = await sync({teacherId, expectedRevision:revision, classes:store.classes.map(c=>({...c,teacherId,start:formatTime(c.start),end:formatTime(c.end)}))});
      revision = result.revision;
      store.classes = result.classes.map(c=>({...c,id:String(c.id),start:toMinutes(c.start),end:toMinutes(c.end),enrolled:Number(c.enrolled)||0}));
    } catch(error) {failed = true;veil.textContent='No se pudieron guardar los cambios';onError(error);}
    finally {saving=false;if(!failed)show(false);}
  }
  store.persist = () => { if(!scheduled && !saving && !failed) {scheduled=true;queueMicrotask(commit);} };
  store.add = items => {
    for(const x of items) store.classes.push({
      id:crypto.randomUUID(),teacherId,date:x.date,start:x.start,end:x.end,
      published:false,booked:!!x.booked,enrolled:0,label:'Disponible',
      group:!!x.group,capacity:x.group?x.capacity:1,online:!!x.online,bachillerato:!!x.bachillerato,bachilleratoSubject:x.bachilleratoSubject || ""
    });
    store.persist();
  };
  // replace, remove, publish, clearDrafts conservan su lógica original.
  // Sus llamadas a persist() ahora sincronizan el lote con el servidor.
  return store;
}
