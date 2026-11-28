import { storage } from '../core/storage.js';
import { state } from '../core/state.js';
import { openDialog } from '../components/dialog.js';
import { notify } from '../components/notification.js';

export function renderNotes(app,state){
  const nl=state.language==='nl';
  app.innerHTML=`<h1 class="page-title">${nl?'Mijn notities':'My notes'}</h1><section class="section"><div class="field"><label for="personal-note" class="visually-hidden">${nl?'Notities':'Notes'}</label><textarea id="personal-note" placeholder="${nl?'Schrijf hier je notities…':'Write your notes here…'}">${escapeTextarea(state.note)}</textarea></div><div class="section-heading"><span id="note-status" class="notes-status" role="status">${nl?'Automatisch opgeslagen':'Saved automatically'}</span><button type="button" id="delete-note" class="danger-button" ${state.note?'':'disabled'}>${nl?'Notitie wissen':'Delete note'}</button></div></section>`;
  const textarea=app.querySelector('#personal-note');
  let timer;
  textarea.addEventListener('input',()=>{state.note=textarea.value;storage.write('note',state.note);const status=app.querySelector('#note-status');status.textContent=nl?'Opslaan…':'Saving…';clearTimeout(timer);timer=setTimeout(()=>status.textContent=nl?'Automatisch opgeslagen':'Saved automatically',450);app.querySelector('#delete-note').disabled=!state.note;});
  app.querySelector('#delete-note').addEventListener('click',()=>openDialog({title:nl?'Notitie wissen?':'Delete note?',message:nl?'Alle tekst in je notitie wordt definitief gewist.':'All text in your note will be permanently deleted.',cancelLabel:nl?'Annuleren':'Cancel',confirmLabel:nl?'Wissen':'Delete',danger:true,onConfirm:()=>{state.note='';storage.write('note','');textarea.value='';app.querySelector('#delete-note').disabled=true;app.querySelector('#note-status').textContent=nl?'Automatisch opgeslagen':'Saved automatically';notify(nl?'Notitie gewist':'Note deleted');}}));
}
function escapeTextarea(value){return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
