export default function NotFound () {
  const el = document.createElement('section')
  el.innerHTML = `
    <div class="card">
      <h1 class="text-xl font-semibold">Halaman tidak ditemukan</h1>
      <p class="empty">Route tidak dikenali. Coba pilih menu di atas.</p>
    </div>
  `
  return el
}
