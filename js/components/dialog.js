export function openDialog({title,message,cancelLabel='Annuleren',confirmLabel='Bevestigen',danger=false,onConfirm}) {
  const root=document.getElementById('dialog-root');
  const dialogId=`dialog-${Date.now()}`;
  root.innerHTML=`<div class="dialog-backdrop"><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="${dialogId}"><h2 id="${dialogId}">${title}</h2><p>${message}</p><div class="dialog-actions"><button type="button" class="secondary-button" data-dialog="cancel">${cancelLabel}</button><button type="button" class="${danger?'danger-button':'primary-button'}" data-dialog="confirm">${confirmLabel}</button></div></section></div>`;
  const cancel=()=>{root.innerHTML='';cancelButton.focus?.();};
  const cancelButton=root.querySelector('[data-dialog="cancel"]');
  const confirmButton=root.querySelector('[data-dialog="confirm"]');
  cancelButton.addEventListener('click',cancel);
  confirmButton.addEventListener('click',()=>{root.innerHTML='';onConfirm?.();});
  root.querySelector('.dialog-backdrop').addEventListener('click',event=>{if(event.target===event.currentTarget)cancel();});
  root.querySelector('.dialog').addEventListener('keydown',event=>{if(event.key==='Escape')cancel();});
  cancelButton.focus();
}
