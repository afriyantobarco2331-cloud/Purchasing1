# Purchasing App — Tailwind + Vite (Vanilla JS)

Aplikasi web modular (Dashboard, Vendors, Purchasing, Reports) dengan penyimpanan **LocalStorage**.
Dibangun menggunakan **Node.js + Vite + Tailwind CSS**.

## Jalankan
```bash
npm install
npm run dev
# buka URL yang tampil (default http://localhost:5173)
```

## Build produksi
```bash
npm run build
npm run preview
```

## Struktur
```
purchasing-app-tailwind/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
└─ src/
   ├─ styles.css          # Tailwind entry + util classes
   ├─ main.js             # Router + LocalStorage store
   └─ modules/
      ├─ dashboard.js
      ├─ vendors.js
      ├─ purchasing.js
      └─ reports.js
```
