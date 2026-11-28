import { escapeHtml } from '../utils/formatting.js';
import { formatCents } from '../core/currency.js';

const icons={
  bottle:'<path d="M9 2h6v4l2 3v12H7V9l2-3V2Zm0 4h6"/>',
  'bottle-large':'<path d="M8 2h8v5l2 4v10H6V11l2-4V2Zm0 5h8"/>',
  can:'<path d="M7 5c0-2 10-2 10 0v14c0 2-10 2-10 0V5Zm0 2c0 2 10 2 10 0"/>',
  beer:'<path d="M8 2h8v4l1 3v12H7V9l1-3V2Zm0 5h8m-9 5h10"/>',
  crate:'<path d="M3 7h18v13H3V7Zm0 5h18M8 7v13m8-13v13"/>',
  'crate-full':'<path d="M3 7h18v13H3V7Zm0 5h18M8 7v13m8-13v13M6 4h12"/>'
};
export function categoryIcon(category){ const svg=icons[category.icon]||icons.bottle; return `<span class="category-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${svg}</svg></span>`; }
export function categoryRow(category,quantity,language,layout='list') {
  const minus=language==='nl'?'Aantal verlagen':'Decrease quantity';
  const plus=language==='nl'?'Aantal verhogen':'Increase quantity';
  const per=language==='nl'?'per stuk':'per item';
  const wrapper=layout==='cards'?'category-card':'category-row';
  const head=layout==='cards'?'<div class="category-head">':'';
  const headClose=layout==='cards'?'</div>':'';
  return `<article class="${wrapper}" data-category-id="${escapeHtml(category.id)}">${head}${categoryIcon(category)}<div class="category-details"><div class="category-name">${escapeHtml(category.name)}</div><div class="category-price">${formatCents(category.depositCents,language)} ${per}</div></div>${headClose}<div class="quantity-controls"><button type="button" class="icon-button" data-action="minus" aria-label="${minus}: ${escapeHtml(category.name)}">−</button><input type="number" inputmode="numeric" min="0" step="1" value="${quantity}" aria-label="${escapeHtml(category.name)} quantity"><button type="button" class="icon-button" data-action="plus" aria-label="${plus}: ${escapeHtml(category.name)}">+</button></div></article>`;
}
