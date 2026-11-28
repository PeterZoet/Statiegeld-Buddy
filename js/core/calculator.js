export function parseDecimalCents(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? Math.round(value * 100) : null;
  if (typeof value !== 'string') return null;
  const clean = value.trim().replace(/\s/g,'').replace(',','.');
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  const cents = Math.round(Number(clean) * 100);
  return Number.isSafeInteger(cents) && cents >= 0 ? cents : null;
}
export function parseQuantity(value) {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const clean = String(value).trim();
  if (!/^\d+$/.test(clean)) return null;
  const quantity = Number(clean);
  return Number.isSafeInteger(quantity) && quantity >= 0 ? quantity : null;
}
export function calculate(categories, quantities, groceryCents) {
  const groceries = Number.isSafeInteger(groceryCents) ? groceryCents : 0;
  const subtotals = categories.map(category => {
    const quantity = parseQuantity(quantities[category.id] ?? 0) ?? 0;
    const price = Number.isSafeInteger(category.depositCents) ? category.depositCents : 0;
    return { categoryId:category.id, quantity, subtotal:quantity * price };
  });
  const deposit = subtotals.reduce((sum,row) => sum + row.subtotal,0);
  return { groceryCents:groceries, subtotals, depositCents:Number.isSafeInteger(deposit) ? deposit : 0, differenceCents:groceries - deposit };
}
