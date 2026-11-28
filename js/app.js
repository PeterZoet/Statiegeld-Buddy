import { state, saveCalculation } from './core/state.js';
import { storage } from './core/storage.js';
import { createBottomNavigation } from './core/navigation.js';
import { renderCalculator } from './pages/calculator-page.js';
import { renderOverview } from './pages/overview-page.js';
import { renderSettings } from './pages/settings-page.js';
import { renderNotes } from './pages/notes-page.js';
import { registerPWA } from './services/pwa.js';

const app=document.getElementById('app');
const nav=document.getElementById('bottom-nav');
function applyPreferences(){
  document.documentElement.lang=state.language;
  if(state.theme==='system'){document.documentElement.removeAttribute('data-theme');const dark=matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=dark?'dark':'light';}else document.documentElement.dataset.theme=state.theme;
  document.documentElement.dataset.font=state.fontSize;
}
function renderNavigation(){nav.innerHTML=createBottomNavigation(state.page,state.language,()=>{});nav.querySelectorAll('[data-page]').forEach(button=>button.addEventListener('click',()=>navigate(button.dataset.page)));}
function navigate(page){if(!['calculator','overview','settings','notes'].includes(page))return;saveCalculation();state.page=page;renderNavigation();renderPage();window.scrollTo({top:0,behavior:'instant'});}
function renderPage(){if(state.page==='calculator')renderCalculator(app,state);if(state.page==='overview')renderOverview(app,state);if(state.page==='settings')renderSettings(app,state,refreshAfterPreferences);if(state.page==='notes')renderNotes(app,state);}
function refreshAfterPreferences(){applyPreferences();renderNavigation();renderPage();}
function updateOfflineStatus(){const el=document.getElementById('offline-status');el.textContent=navigator.onLine?'':(state.language==='nl'?'Offline gereed':'Offline ready');}
applyPreferences();renderNavigation();renderPage();updateOfflineStatus();window.addEventListener('online',updateOfflineStatus);window.addEventListener('offline',updateOfflineStatus);matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(state.theme==='system')applyPreferences();});registerPWA();
