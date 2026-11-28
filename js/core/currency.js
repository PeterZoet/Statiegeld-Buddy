export function formatCents(cents, language='nl') {
  const safe = Number.isSafeInteger(cents) ? cents : 0;
  return new Intl.NumberFormat(language === 'nl' ? 'nl-NL' : 'en-GB',{style:'currency',currency:'EUR'}).format(safe / 100);
}
export function centsToDecimal(cents) {
  if (!Number.isSafeInteger(cents)) return '';
  return `${Math.floor(cents / 100)},${String(cents % 100).padStart(2,'0')}`;
}
