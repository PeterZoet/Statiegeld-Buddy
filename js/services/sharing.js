export async function shareOrCopy(text,language) {
  if(navigator.share){ try { await navigator.share({title:'Statiegeld Buddy',text}); return 'shared'; } catch(error){ if(error?.name==='AbortError') return 'cancelled'; } }
  if(navigator.clipboard?.writeText){ try { await navigator.clipboard.writeText(text); return 'copied'; } catch {} }
  const fallback=document.createElement('textarea'); fallback.value=text; fallback.style.position='fixed';fallback.style.opacity='0';document.body.append(fallback);fallback.select();
  const ok=document.execCommand('copy');fallback.remove();return ok?'copied':'error';
}
