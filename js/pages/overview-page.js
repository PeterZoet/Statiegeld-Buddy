import { calculate } from '../core/calculator.js';
import { formatCents } from '../core/currency.js';
import { escapeHtml } from '../utils/formatting.js';
import { shareOrCopy } from '../services/sharing.js';
import { notify } from '../components/notification.js';

export function renderOverview(app,state){
  const nl=state.language==='nl';
  const enabled=state.categories.filter(c=>c.enabled!==false).sort((a,b)=>a.order-b.order);
  const result=calculate(enabled,state.quantities,state.groceryCents);
  const diff=result.differenceCents;
  const rows=result.subtotals.filter(row=>row.quantity>0).map(row=>{const category=enabled.find(c=>c.id===row.categoryId);return `<tr><td>${escapeHtml(category.name)}</td><td>${row.quantity}</td><td>${formatCents(category.depositCents,state.language)}</td><td>${formatCents(row.subtotal,state.language)}</td></tr>`;}).join('');
  const totalItems=result.subtotals.reduce((sum,row)=>sum+row.quantity,0);
  app.innerHTML=`<h1 class="page-title">${nl?'Overzicht':'Overview'}</h1><section class="summary overview-financial"><div class="summary-line"><span>${nl?'Bedrag boodschappen':'Grocery amount'}</span><strong>${formatCents(state.groceryCents,state.language)}</strong></div><div class="summary-line" style="margin-top:10px"><span>${nl?'Totaal statiegeld':'Total deposit'}</span><strong>${formatCents(result.depositCents,state.language)}</strong></div><div class="summary-result"><span class="summary-label">${diff<0?(nl?'Geef terug aan klant':'Return to customer'):(nl?'Klant betaalt':'Customer pays')}</span><strong>${formatCents(Math.abs(diff),state.language)}</strong></div></section><section class="section"><div class="section-heading"><h2>${nl?'Ingeleverde verpakkingen':'Returned packaging'}</h2></div><table class="overview-breakdown"><thead><tr><th>${nl?'Categorie':'Category'}</th><th>${nl?'Aantal':'Qty'}</th><th>${nl?'Prijs':'Price'}</th><th>${nl?'Bedrag':'Amount'}</th></tr></thead><tbody>${rows||`<tr><td colspan="4">${nl?'Geen verpakkingen ingevoerd':'No packaging entered'}</td></tr>`}</tbody></table><div class="overview-total-items">${nl?'Totaal aantal':'Total items'}: ${totalItems}</div></section><button type="button" id="share-result" class="primary-button full-button">${nl?'Delen / kopiëren':'Share / copy'}</button>`;
  app.querySelector('#share-result').addEventListener('click',async()=>{
    const status=diff<0?(nl?'Geef terug aan klant':'Return to customer'):(nl?'Klant betaalt':'Customer pays');
    const text=[`Statiegeld Buddy`,``,`${nl?'Bedrag boodschappen':'Grocery amount'}: ${formatCents(state.groceryCents,state.language)}`,`${nl?'Totaal statiegeld':'Total deposit'}: ${formatCents(result.depositCents,state.language)}`,`${status}: ${formatCents(Math.abs(diff),state.language)}`,``,`${nl?'Ingeleverde verpakkingen':'Returned packaging'}:`,...result.subtotals.filter(row=>row.quantity>0).map(row=>{const c=enabled.find(c=>c.id===row.categoryId);return `${c.name}: ${row.quantity} x ${formatCents(c.depositCents,state.language)} = ${formatCents(row.subtotal,state.language)}`;}),``,`${nl?'Totaal aantal':'Total items'}: ${totalItems}`].join('\n');
    const outcome=await shareOrCopy(text,state.language);
    if(outcome==='copied')notify(nl?'Samenvatting gekopieerd':'Summary copied');else if(outcome==='shared')notify(nl?'Samenvatting gedeeld':'Summary shared');else if(outcome==='cancelled'){}else notify(nl?'Delen is niet gelukt':'Sharing failed');
  });
}
