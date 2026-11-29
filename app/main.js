// Router hash AngkaNusa: #/home, #/penduduk, #/ekonomi, #/harga-kerja,
// #/kesejahteraan, #/provinsi, #/tentang. Tanpa network, tanpa framework.
import { PAGES, wire } from './views.js';

const NAV = [
  ['home', 'Beranda'], ['penduduk', 'Penduduk'], ['ekonomi', 'Ekonomi'],
  ['harga-kerja', 'Harga & Kerja'], ['kesejahteraan', 'Kesejahteraan'],
  ['provinsi', 'Provinsi'], ['tentang', 'Tentang'],
];

const app = document.getElementById('app');
const nav = document.getElementById('nav');

nav.innerHTML = NAV.map(([k, label]) =>
  `<a href="#/${k}" data-page="${k}">${label}</a>`).join('');

function route() {
  const page = (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0];
  const key = PAGES[page] ? page : 'home';
  nav.querySelectorAll('a').forEach(a =>
    a.classList.toggle('active', a.dataset.page === key));
  app.innerHTML = PAGES[key]();
  wire(key, app);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
