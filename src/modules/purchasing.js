import { store, saveStore } from '../main.js'

export default function Purchasing () {
  const el = document.createElement('section')
  el.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <h1 class="text-xl font-semibold mb-3">Purchase Request (PR)</h1>
        <div class="flex gap-2 items-center flex-wrap mb-3">
          <input id="prItem" placeholder="Nama item" class="input" />
          <input id="prQty" type="number" placeholder="Qty" class="input w-24" />
          <input id="prAmount" type="number" placeholder="Amount" class="input" />
          <select id="prStatus" class="select">
            <option>Draft</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
          <button class="btn btn-primary" id="btnAddPR">Tambah</button>
        </div>
        ${renderPRTable(store.pr)}
      </div>

      <div class="card">
        <h1 class="text-xl font-semibold mb-3">Purchase Order (PO)</h1>
        <div class="flex gap-2 items-center flex-wrap mb-3">
          <select id="poVendor" class="select">
            ${store.vendors.map(v => `<option>${v.name}</option>`).join('')}
          </select>
          <input id="poAmount" type="number" placeholder="Amount" class="input" />
          <input id="poEta" type="date" class="input" />
          <button class="btn btn-primary" id="btnAddPO">Buat PO</button>
        </div>
        ${renderPOTable(store.po)}
      </div>
    </div>
  `

  function renderPRTable (data) {
    return `
      <table class="table" id="prTable">
        <thead><tr><th>PR No</th><th>Item</th><th>Qty</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>${data.map(p => `
          <tr><td>${p.prNo}</td><td>${p.item}</td><td>${p.qty}</td><td>${formatIDR(p.amount)}</td><td>${p.status}</td></tr>
        `).join('')}</tbody>
      </table>
    `
  }
  function renderPOTable (data) {
    return `
      <table class="table" id="poTable">
        <thead><tr><th>PO No</th><th>Vendor</th><th>Amount</th><th>ETA</th><th>Status</th></tr></thead>
        <tbody>${data.map(po => `
          <tr><td>${po.poNo}</td><td>${po.vendor}</td><td>${formatIDR(po.amount)}</td><td>${po.eta}</td><td>${po.status}</td></tr>
        `).join('')}</tbody>
      </table>
    `
  }
  function formatIDR (n) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0)
  }
  function nextNo (prefix, len, count) {
    return `${prefix}-${String(count + 1).padStart(len, '0')}`
  }

  el.querySelector('#btnAddPR').addEventListener('click', () => {
    const item = el.querySelector('#prItem').value.trim()
    const qty = parseInt(el.querySelector('#prQty').value || '0', 10)
    const amount = parseInt(el.querySelector('#prAmount').value || '0', 10)
    const status = el.querySelector('#prStatus').value
    if (!item || qty <= 0 || amount <= 0) { alert('Lengkapi item/qty/amount.'); return }
    const prNo = nextNo('PR', 4, store.pr.length)
    store.pr.push({ prNo, item, qty, amount, status })
    saveStore()
    el.querySelector('#prTable').outerHTML = renderPRTable(store.pr)
    el.querySelector('#prItem').value = ''
    el.querySelector('#prQty').value = ''
    el.querySelector('#prAmount').value = ''
  })

  el.querySelector('#btnAddPO').addEventListener('click', () => {
    const vendor = el.querySelector('#poVendor').value
    const amount = parseInt(el.querySelector('#poAmount').value || '0', 10)
    const eta = el.querySelector('#poEta').value || ''
    if (!vendor || amount <= 0 || !eta) { alert('Lengkapi vendor/amount/ETA.'); return }
    const poNo = `PO-${new Date().getFullYear()}-${String(store.po.length + 1).padStart(4, '0')}`
    store.po.push({ poNo, vendor, amount, eta, status: 'Open' })
    saveStore()
    el.querySelector('#poTable').outerHTML = renderPOTable(store.po)
    el.querySelector('#poAmount').value = ''
    el.querySelector('#poEta').value = ''
  })

  return el
}
