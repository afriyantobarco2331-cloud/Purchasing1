import './styles.css'
import Dashboard from './modules/dashboard.js'
import Vendors from './modules/vendors.js'
import Purchasing from './modules/purchasing.js'
import Reports from './modules/reports.js'
import NotFound from './modules/notfound.js'

// ===== Persistence (LocalStorage) =====
const STORAGE_KEY = 'purchasing_app_v1'

const seed = {
  vendors: [
    { id: 'V001', name: 'PT Sumber Jaya', email: 'sales@sumberjaya.id', rating: 4.6 },
    { id: 'V002', name: 'CV Berkah Abadi', email: 'halo@berkahabadi.co', rating: 4.1 },
  ],
  pr: [
    { prNo: 'PR-0001', item: 'Laptop 14" i5', qty: 5, amount: 45000000, status: 'Approved' },
    { prNo: 'PR-0002', item: 'Mouse Wireless', qty: 20, amount: 4000000, status: 'Pending' },
  ],
  po: [
    { poNo: 'PO-2025-0001', vendor: 'PT Sumber Jaya', amount: 42000000, eta: '2025-09-28', status: 'Open' },
  ],
}

function loadStore () {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        vendors: Array.isArray(parsed.vendors) ? parsed.vendors : [],
        pr: Array.isArray(parsed.pr) ? parsed.pr : [],
        po: Array.isArray(parsed.po) ? parsed.po : [],
      }
    }
  } catch (e) {
    console.warn('Gagal parse LocalStorage, pakai seed:', e)
  }
  return structuredClone(seed)
}

export let store = loadStore()

export function saveStore () {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
  } catch (e) {
    console.error('Gagal simpan ke LocalStorage:', e)
    alert('Penyimpanan lokal penuh / diblokir browser.')
  }
}

export function resetStore (toSeed = true) {
  store = toSeed ? structuredClone(seed) : { vendors: [], pr: [], po: [] }
  saveStore()
  render()
}

// ===== Router =====
const routes = {
  '#/': Dashboard,
  '#/dashboard': Dashboard,
  '#/vendors': Vendors,
  '#/purchasing': Purchasing,
  '#/reports': Reports,
}

const appEl = document.getElementById('app')
const menuEl = document.getElementById('menu')

function setActive (href) {
  ;[...menuEl.querySelectorAll('a')].forEach(a => {
    a.classList.toggle('bg-sky-400', a.getAttribute('href') === href)
    a.classList.toggle('text-slate-900', a.getAttribute('href') === href)
  })
}

function render () {
  const hash = location.hash || '#/dashboard'
  const mod = routes[hash] || NotFound
  appEl.innerHTML = ''
  const view = mod()
  appEl.appendChild(view)
  setActive(hash)
}

window.addEventListener('hashchange', render)
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear()
  if (!localStorage.getItem(STORAGE_KEY)) saveStore()
  if (!location.hash) location.hash = '#/dashboard'
  render()
})
