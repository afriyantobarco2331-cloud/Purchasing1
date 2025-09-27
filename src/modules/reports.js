import { store } from '../main.js'

export default function Reports () {
  const totalPR = store.pr.reduce((s,p)=>s+(p.amount||0),0)
  const totalPO = store.po.reduce((s,p)=>s+(p.amount||0),0)

  const el = document.createElement('section')
  el.innerHTML = `
    <div class="card">
      <h1 class="text-xl font-semibold mb-3">Reports</h1>
      <div class="grid-2">
        <div>
          <h2 class="text-lg font-semibold mb-1">Ringkasan</h2>
          <ul class="list-disc pl-5 space-y-1">
            <li>Total PR Amount: <b>${formatIDR(totalPR)}</b></li>
            <li>Total PO Amount: <b>${formatIDR(totalPO)}</b></li>
            <li>Vendor Terdaftar: <b>${store.vendors.length}</b></li>
          </ul>
        </div>
        <div>
          <h2 class="text-lg font-semibold mb-1">Filter (Mock)</h2>
          <div class="flex gap-2 items-center flex-wrap">
            <select class="select"><option>Semua Vendor</option>${store.vendors.map(v=>`<option>${v.name}</option>`).join('')}</select>
            <select class="select"><option>Semua Status</option><option>Open</option><option>Closed</option></select>
            <button class="btn">Terapkan</button>
          </div>
          <p class="empty">Implementasikan filter & ekspor (CSV/PDF) sesuai kebutuhan.</p>
        </div>
      </div>
    </div>
  `
  function formatIDR (n) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0)
  }
  return el
}
