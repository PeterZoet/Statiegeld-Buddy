export function createBottomNavigation(activePage, language, onNavigate) {
  void onNavigate;
  const labels = language === 'nl'
    ? [['calculator','Berekenen','calculator'],['overview','Overzicht','overview'],['settings','Instellen','settings'],['notes','Notities','notes']]
    : [['calculator','Calculate','calculator'],['overview','Overview','overview'],['settings','Settings','settings'],['notes','Notes','notes']];
  const icons={calculator:'<path d="M4 3h16v18H4zM8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2m-8 3h8"/>',overview:'<path d="M4 20V10m5 10V4m6 16v-7m5 7V7"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>',notes:'<path d="M5 3h14v18H5zM8 7h8M8 11h8M8 15h5"/>'};
  return labels.map(([page,label,icon])=>`<button type="button" class="${activePage===page?'active':''}" data-page="${page}" aria-current="${activePage===page?'page':'false'}"><svg aria-hidden="true" viewBox="0 0 24 24">${icons[icon]}</svg><span>${label}</span></button>`).join('');
}
