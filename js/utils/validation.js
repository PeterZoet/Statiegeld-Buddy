export function validateCategory(category) {
  const name = String(category.name ?? '').trim();
  if (!name) return 'naam_verplicht';
  if (name.length > 60) return 'naam_te_lang';
  if (!Number.isSafeInteger(category.depositCents) || category.depositCents < 0 || category.depositCents > 100000) return 'prijs_ongeldig';
  return '';
}
