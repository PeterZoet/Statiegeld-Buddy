import { storage } from './storage.js';

export const defaultCategories = [
  {id:'small-bottle',name:'Kleine plastic fles',depositCents:15,icon:'bottle',order:1,enabled:true},
  {id:'large-bottle',name:'Grote plastic fles',depositCents:25,icon:'bottle-large',order:2,enabled:true},
  {id:'can',name:'Blikje',depositCents:15,icon:'can',order:3,enabled:true},
  {id:'beer-bottle',name:'Bierflesje',depositCents:10,icon:'beer',order:4,enabled:true},
  {id:'empty-crate',name:'Leeg bierkrat',depositCents:150,icon:'crate',order:5,enabled:true},
  {id:'full-crate',name:'Vol bierkrat',depositCents:390,icon:'crate-full',order:6,enabled:true}
];

const storedCategories = storage.read('categories',null);
const categories = Array.isArray(storedCategories) && storedCategories.length ? storedCategories : structuredClone(defaultCategories);

export const state = {
  language: storage.read('language','nl') === 'en' ? 'en' : 'nl',
  theme: ['light','dark','system'].includes(storage.read('theme','system')) ? storage.read('theme','system') : 'system',
  fontSize: ['small','normal','large'].includes(storage.read('fontSize','normal')) ? storage.read('fontSize','normal') : 'normal',
  view: storage.read('layout','list') === 'cards' ? 'cards' : 'list',
  page:'calculator',
  categories,
  quantities: storage.read('quantities',{}),
  groceryCents: storage.read('groceryCents',0),
  groceryText: storage.read('groceryText',''),
  note: storage.read('note','')
};
export function saveCalculation() { storage.write('quantities',state.quantities); storage.write('groceryCents',state.groceryCents); storage.write('groceryText',state.groceryText); }
export function saveCategories() { storage.write('categories',state.categories); }
