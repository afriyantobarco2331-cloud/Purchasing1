import { store, saveStore } from '../main.js'

export default function Vendors () {
  const el = document.createElement('section')
  el.innerHTML = `
    <div class="card">
      <h1 class="text-xl font-semibold mb-3">Vendors</h1>
      <div class="flex gap-2 items-center flex-wrap mb-3">
        <input id="vName" placeholder="Nama vendor" class="input" />
        <input id="vEmail" placeholder="Email" class="input" />
        <input id="vRating" type="number" step="0.1" placeholder="Rating" class="input w-28" />
        <button class="btn btn-primary" id="btnAdd">Tambah</button>
        <button class="btn" id="btnReset">Reset</button>
      </div>
      ${renderTable(store.vendors)}
    </div>
  `

  function renderTable (data) {
    return `
      <table class="table" id="vTable">
        <thead><tr><th>ID</th><th>Nama</th><th>Email</th><th>Rating</th></tr></thead>
        <tbody>${data.map(v => `
          <tr><td>${v.id}</td><td>${v.name}</td><td>${v.email}</td><td>${v.rating}</td></tr>
        `).join('')}</tbody>
      </table>
    `
  }

  el.querySelector('#btnAdd').addEventListener('click', () => {
    const name = el.querySelector('#vName').value.trim()
    const email = el.querySelector('#vEmail').value.trim()
    const rating = parseFloat(el.querySelector('#vRating').value || '0')
    if (!name || !email) { alert('Nama & email wajib.'); return }
    const newId = 'V' + String(store.vendors.length + 1).padStart(3, '0')
    store.vendors.push({ id: newId, name, email, rating })
    saveStore()
    el.querySelector('#vTable').outerHTML = renderTable(store.vendors)
    el.querySelector('#vName').value = ''
    el.querySelector('#vEmail').value = ''
    el.querySelector('#vRating').value = ''
  })

  el.querySelector('#btnReset').addEventListener('click', () => {
    if (confirm('Kosongkan daftar vendor?')) {
      store.vendors.splice(0, store.vendors.length)
      saveStore()
      el.querySelector('#vTable').outerHTML = renderTable(store.vendors)
    }
  })

  return el
}
