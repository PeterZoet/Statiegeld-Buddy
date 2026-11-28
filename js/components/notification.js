export function notify(message) {
  const root=document.getElementById('notification-root');
  const item=document.createElement('div');
  item.className='notification'; item.textContent=message; root.append(item);
  setTimeout(()=>item.remove(),3200);
}
