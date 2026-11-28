import { categoryRow } from '../components/category-row.js';
import { calculate } from '../core/calculator.js';
import { formatCents, centsToDecimal } from '../core/currency.js';
import { storage } from '../core/storage.js';
import { openDialog } from '../components/dialog.js';
import { notify } from '../components/notification.js';
import { parseDecimalCents, parseQuantity } from '../core/calculator.js';
import { escapeHtml } from '../utils/formatting.js';

export function renderCalculator(app,state) {
  const nl=state.language==='nl';
  const result=calculate(state.categories.filter(c=>c.enabled!==false),state.quantities,state.groceryCents);
  app.innerHTML=`<h1 class="page-title">${nl?'Berekenen':'Calculate'}</h1><section class="section grocery-section"><label for="grocery">${nl?'Bedrag boodschappen':'Grocery amount'}</label><div class="amount-wrap"><span class="currency">€</span><input id="grocery" class="amount-input" type="text" inputmode="decimal" autocomplete="off" value="${escapeHtml(state.groceryText)}" placeholder="0,00" aria-describedby="grocery-error"></div><div id="grocery-error" class="field-error" aria-live="polite"></div></section><section><div class="section-heading"><h2>${nl?'Verpakkingen':'Packaging'}</h2><div class="segmented" aria-label="${nl?'Categorie-weergave':'Category view'}"><button type="button" data-layout="list" class="${state.view==='list'?'active':''}" aria-pressed="${state.view==='list'}">${nl?'Lijst':'List'}</button><button type="button" data-layout="cards" class="${state.view==='cards'?'active':''}" aria-pressed="${state.view==='cards'}">${nl?'Kaarten':'Cards'}</button></div></div><div id="category-container" class="${state.view==='list'?'category-list':'category-grid'}">${state.categories.filter(c=>c.enabled!==false).sort((a,b)=>a.order-b.order).map(c=>categoryRow(c,state.quantities[c.id]||0,state.language,state.view)).join('')}</div></section><section class="summary" aria-live="polite">${renderSummary(result, nl)} </section><button type="button" id="new-calculation" class="primary-button full-button">${nl?'Nieuwe berekening':'New Calculation'}</button>`;
  bindCalculator(app,state);
}
function renderSummary(result,nl){
  const diff=result.differenceCents;
  if(diff<0)return `<div class="summary-line"><span>${nl?'Totaal statiegeld':'Total deposit'}</span><strong>${formatCents(result.depositCents,nl?'nl':'en')}</strong></div><div class="summary-result"><span class="summary-label">${nl?'Geef terug aan klant':'Return to customer'}</span><strong>${formatCents(Math.abs(diff),nl?'nl':'en')}</strong></div>`;
  return `<div class="summary-line"><span>${nl?'Totaal statiegeld':'Total deposit'}</span><strong>${formatCents(result.depositCents,nl?'nl':'en')}</strong></div><div class="summary-result"><span class="summary-label">${nl?'Klant betaalt':'Customer pays'}</span><strong>${formatCents(diff,nl?'nl':'en')}</strong></div>`;
}
function bindCalculator(app,state){
  const nl=state.language==='nl';
  const grocery=app.querySelector('#grocery');
  grocery.addEventListener('input',()=>{
    state.groceryText=grocery.value;
    const cents=parseDecimalCents(grocery.value);
    state.groceryCents=cents ?? 0;
    app.querySelector('#grocery-error').textContent=cents===null&&grocery.value.trim()? (nl?'Voer een geldig bedrag in.':'Enter a valid amount.'):'';
    storage.write('groceryText',grocery.value);storage.write('groceryCents',state.groceryCents);
    const result=calculate(state.categories.filter(c=>c.enabled!==false),state.quantities,state.groceryCents);
    app.querySelector('.summary').innerHTML=renderSummary(result,nl);
  });
  app.querySelectorAll('[data-layout]').forEach(button=>button.addEventListener('click',()=>{state.view=button.dataset.layout;storage.write('layout',state.view);renderCalculator(app,state);}));
  app.querySelector('#category-container').addEventListener('click',event=>{
    const button=event.target.closest('[data-action]');if(!button)return;
    const article=button.closest('[data-category-id]');const id=article.dataset.categoryId;
    let quantity=parseQuantity(state.quantities[id]||0)||0;
    quantity=Math.max(0,quantity+(button.dataset.action==='plus'?1:-1));state.quantities[id]=quantity;storage.write('quantities',state.quantities);renderCalculator(app,state);
  });
  app.querySelector('#category-container').addEventListener('input',event=>{
    if(event.target.matches('input[type="number"]')){const article=event.target.closest('[data-category-id]');let quantity=parseQuantity(event.target.value);if(quantity===null){quantity=0;event.target.value='0';}state.quantities[article.dataset.categoryId]=quantity;storage.write('quantities',state.quantities);const result=calculate(state.categories.filter(c=>c.enabled!==false),state.quantities,state.groceryCents);app.querySelector('.summary').innerHTML=renderSummary(result,nl);}
  });
  app.querySelector('#new-calculation').addEventListener('click',()=>{
    const nonEmpty=state.groceryText.trim()!==''||Object.values(state.quantities).some(q=>Number(q)>0);
    const reset=()=>{state.groceryText='';state.groceryCents=0;state.quantities={};storage.write('groceryText','');storage.write('groceryCents',0);storage.write('quantities',{});renderCalculator(app,state);notify(nl?'Nieuwe berekening gestart':'New calculation started');};
    if(!nonEmpty)reset();else openDialog({title:nl?'Nieuwe berekening?':'New calculation?',message:nl?'Het huidige bedrag en alle aantallen worden gewist.':'The current amount and all quantities will be cleared.',cancelLabel:nl?'Annuleren':'Cancel',confirmLabel:nl?'Wissen':'Clear',danger:true,onConfirm:reset});
  });
}
