# Deploy Swim Academy Center (SAC)

Proyek ini adalah website statis (HTML, Tailwind CSS, JavaScript). Tidak perlu database, API key, server aplikasi, atau environment variable. Form konsultasi membuka WhatsApp.

## Metode paling cepat — Netlify Drop
1. Ekstrak ZIP ini. Di dalamnya sudah ada folder `dist/` yang siap dipublikasikan.
2. Buka https://app.netlify.com/drop dan masuk akun jika diminta.
3. Drag & drop **folder dist** (bukan folder proyek yang berisi source) ke area upload.
4. Tunggu proses upload dan buka URL hasil deploy dari Netlify.

Tidak perlu Node.js atau instal paket untuk metode ini. Jika ada perubahan kode, jalankan build ulang sebelum upload folder dist yang baru.

## Vercel — melalui GitHub
1. Ekstrak ZIP, lalu buka folder proyek yang berisi `index.html`, `package.json` dan `vercel.json`.
2. Upload seluruh isi folder proyek ke repository GitHub (jangan ikutkan `node_modules/`, `.vercel/` atau `.netlify/`). Folder `dist/` dapat diabaikan oleh Git karena dibuat otomatis.
3. Masuk ke https://vercel.com/new dan import repository tadi.
4. Pastikan root directory adalah direktori yang berisi `vercel.json` dan gunakan setting berikut. File konfigurasi sudah disiapkan:

   | Setting | Value |
   |---|---|
   | Framework Preset | Other |
   | Install Command | npm ci --include=dev |
   | Build Command | npm run build |
   | Output Directory | dist |
   | Node.js Version | 24.x |
   | Environment Variables | Kosong |

5. Klik Deploy. Vercel akan menjalankan build dan menampilkan URL setelah selesai.

Alternatif menggunakan CLI: buka terminal di folder proyek, jalankan `npx vercel`, login dan ikuti prompt. Gunakan `npx vercel --prod` untuk production setelah project terhubung.

## Netlify — deploy otomatis melalui GitHub
1. Upload source proyek ke GitHub.
2. Masuk ke https://app.netlify.com/ dan pilih import proyek dari Git.
3. Pilih repository. Netlify membaca `netlify.toml` secara otomatis.
4. Pastikan Build Command = `npm run build`, Publish Directory = `dist`, dan base directory adalah root proyek.
5. Deploy. Perubahan pada branch production dapat memicu deploy berikutnya.

## Menjalankan build lokal
Install Node.js versi 24, buka terminal di direktori proyek, lalu:

```bash
npm ci --include=dev
npm run build
```

Tailwind CSS akan dikompilasi, kemudian script build menyalin hanya `index.html`, `css/`, `js/`, dan `assets/` ke `dist/`. Buka `dist/index.html` untuk preview lokal. Untuk melihat source tanpa server, buka `index.html` pada root.

Untuk rebuild hanya hasil statis dari CSS yang sudah dikompilasi:

```bash
npm run build:static
```

Untuk pengembangan, ubah `index.html`, `src/input.css`, `js/main.js`, atau `assets/` pada root. Jangan mengedit isi `dist/` langsung karena akan ditimpa setiap build.

## Verifikasi dan pemecahan masalah

- 404 halaman utama: pastikan output/publish directory adalah `dist` dan berisi `index.html`.
- CSS/gambar gagal dimuat: upload seluruh folder dist, bukan hanya index.html.
- Build gagal: pakai Node.js 24.x, jalankan npm ci, pastikan lockfile ikut masuk repo, dan periksa log build.
- Form konsultasi memerlukan koneksi internet untuk membuka WhatsApp; tidak ada pengiriman otomatis.
- Sebelum mempublikasikan ke masyarakat, tinjau kembali data jadwal dan kontak serta ganti logo/foto ilustratif dengan aset resmi apabila tersedia.

## Dokumentasi platform
- Vercel: https://vercel.com/docs/builds/configure-a-build
- Vercel config: https://vercel.com/docs/project-configuration/vercel-json
- Netlify Drop: https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/
- Netlify config: https://docs.netlify.com/build/configure-builds/file-based-configuration/

## Hasil pengujian paket
- npm ci dan npm run build berhasil menggunakan Node.js 24.
- dist/ dirender melalui HTTP lokal pada viewport 1440 px dan 375 px. CSS, gambar, font dan JavaScript berhasil dimuat, tanpa error JavaScript atau overflow horizontal.
- Dialog konsultasi, pemilihan program otomatis dan penutupan dengan Escape berhasil.
- Konfigurasi disiapkan berdasarkan dokumentasi Vercel/Netlify. Deploy ke akun hosting belum dilakukan.
