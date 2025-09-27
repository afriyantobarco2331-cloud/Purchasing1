import { store, resetStore } from '../main.js'

export default function Dashboard () {
  const el = document.createElement('section')
  el.innerHTML = `
    <div class="grid-3">
      <div class="card space-y-3">
        <h2 class="text-lg font-semibold">Overview</h2>
        <div class="flex items-center gap-2 flex-wrap">
          <span class="badge">PR</span><strong>${store.pr.length}</strong>
          <span class="badge">PO</span><strong>${store.po.length}</strong>
          <span class="badge">Vendors</span><strong>${store.vendors.length}</strong>
        </div>
        <div class="flex gap-2 pt-1">
          <button id="btnResetEmpty" class="btn">Kosongkan Data</button>
          <button id="btnResetSeed" class="btn">Reset ke Sample</button>
        </div>
      </div>

      <div class="card">
        <h2 class="text-lg font-semibold mb-2">Recent PR</h2>
        ${
          store.pr.length
            ? `<table class="table">
                <thead><tr><th>PR No</th><th>Item</th><th>Qty</th><th>Status</th></tr></thead>
                <tbody>
                  ${store.pr.slice(0,5).map(p => `
                    <tr><td>${p.prNo}</td><td>${p.item}</td><td>${p.qty}</td><td>${p.status}</td></tr>
                  `).join('')}
                </tbody>
              </table>`
            : `<div class="empty">Belum ada PR.</div>`
        }
      </div>

      <div class="card">
        <h2 class="text-lg font-semibold mb-2">Tips</h2>
        <p>Klik menu <b>Vendors</b> untuk kelola pemasok, <b>Purchasing</b> untuk PR & PO, dan <b>Reports</b> untuk ringkasan.</p>
      </div>
    </div>
  `

  el.querySelector('#btnResetEmpty').addEventListener('click', () => {
    if (confirm('Kosongkan semua data?')) resetStore(false)
  })
  el.querySelector('#btnResetSeed').addEventListener('click', () => {
    if (confirm('Kembalikan data contoh awal?')) resetStore(true)
  })

  return el
}
