const aliases=Object.freeze({MAT:'MAT',MATEMATICA:'MAT',MATEMATICAS:'MAT',FIS:'FIS',FISICA:'FIS',QUI:'QUI',QUIMICA:'QUI',BIO:'BIO',BIOLOGIA:'BIO',CIE:'CIE',CIENCIAS:'CIE'});
const labels=Object.freeze({MAT:'Matemática',FIS:'Física',QUI:'Química',BIO:'Biología',CIE:'Ciencias'});
export function subjectId(value){const key=String(value||'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();return Object.hasOwn(aliases,key)?aliases[key]:'';}
export function subjectLabel(value){return labels[subjectId(value)]||String(value||'');}
export function subjectLabels(values){return [...new Set((Array.isArray(values)?values:String(values||'').split('|')).filter(Boolean).map(subjectLabel))];}
