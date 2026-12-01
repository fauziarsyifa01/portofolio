# Planning Portfolio

Prototipe **personal CV + interactive project atlas** bertema putih dan maroon. Dibangun dengan Next.js 16, Tailwind CSS 4, komponen UI bergaya shadcn (Radix UI), dan MapLibre GL.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Untuk memeriksa build produksi, jalankan `npm run build`.

## Mengganti konten contoh

- Profil, pendidikan, pengalaman kerja, organisasi, sertifikasi, keahlian, dan minat ada di `lib/portfolio.ts` pada objek `profile`.
- Enam proyek contoh, kategori, warna, koordinat, dan jenis output ada di `lib/portfolio.ts` pada array `projects`.
- Tampilan detail menurut jenis output ada di `DetailOutput` dalam `app/page.tsx`. Ganti PDF contoh di `public/sample-policy-brief.pdf`, layer GeoJSON ilustratif di `components/atlas-map.tsx`, serta ilustrasi proyek di `components/project-visual.tsx` dengan aset asli.
- Tombol **Print CV** memanggil dialog cetak browser. Layout cetaknya diatur oleh `@media print` dalam `app/globals.css`.

Proyek dan seluruh isi CV masih **data ilustratif**. Peta dasar memuat tile dari CARTO/OpenStreetMap sehingga memerlukan koneksi internet pada browser. Seluruh hasil kerja dan klaim profesional perlu diganti dengan materi asli sebelum portfolio dipublikasikan.
