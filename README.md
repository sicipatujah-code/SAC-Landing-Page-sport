# Swim Academy Center — Landing Page

Landing page promosi les dan klub renang SAC Tasikmalaya, dalam Bahasa Indonesia. Dibangun menggunakan HTML semantik, Tailwind CSS 4.3.5 (hasil build sudah disertakan), dan JavaScript vanilla. Tidak perlu server atau CDN untuk melihat tampilan.

## Cara menjalankan
1. Ekstrak ZIP ke suatu folder.
2. Buka `index.html` dengan Chrome, Edge, Firefox, atau browser modern lainnya.
3. Untuk hosting, folder `dist/` sudah siap diunggah ke Netlify Drop atau web server. **Untuk Vercel, Netlify via GitHub, dan panduan konfigurasi lengkap, lihat [DEPLOY.md](DEPLOY.md)**.

## Mengubah proyek
- **index.html**: isi, program, jadwal, kontak, SEO.
- **src/input.css**: sumber Tailwind CSS, token warna, font, komponen, media query, dan motion.
- **css/style.css**: CSS hasil kompilasi, siap dipakai tanpa internet.
- **js/main.js**: navigasi, scroll progress, animasi saat section masuk viewport, form konsultasi, FAQ, dan penanda jadwal WIB.
- **assets/images/**: foto ilustrasi hasil generasi AI. Bukan dokumentasi asli lokasi, peserta, maupun pelatih SAC.
- **assets/fonts/**: font lokal Manrope dan DM Sans (SIL Open Font License). Lisensi disertakan.
- **design-system/MASTER.md**: bedah referensi, arah desain, dan token yang digunakan.

Jika perlu mengubah CSS sumber, instal Node.js 24 dan jalankan:
```sh
npm ci --include=dev
npm run build
```
Untuk pengembangan dengan auto-rebuild:
```sh
npm run watch
```

WhatsApp, Google Maps, Instagram, Blogspot, dan liputan berita membutuhkan internet. Form konsultasi tidak memakai backend dan tidak menyimpan/mengirim pesan secara diam-diam; pengguna diarahkan ke WhatsApp dengan isi pesan yang dapat diperiksa sebelum dikirim.

## Data & pengecekan
- Alamat, rating 4,9 (13 ulasan), nomor telepon, jam operasional, serta informasi layanan: data dari brief pengguna yang dicocokkan dengan penelusuran publik Google Maps dan Blogspot.
- [Google Maps SAC](https://maps.google.com/maps?cid=12580191007900959854)
- [Blog resmi SAC](https://edwinpuryana.blogspot.com/)
- [Instagram Edwin Puryana](https://www.instagram.com/edwin_puryana/) — dirujuk oleh blog SAC, belum diuji login atau kepemilikannya saat ini.
- [Liputan SAC Swimming Championship 2, Cakrawala Media](https://www.cakrawalamedia.co.id/gelaran-sac-swimming-championship-2-lahirkan-bintang-renang-jawa-barat/) — 26 Desember 2023; diikuti atlet dari 47 klub Jawa Barat.
- Pengecekan publik dilakukan 29 Desember 2026. Data rating dan jadwal adalah snapshot, bukan data real-time.
- Biaya, slot per program, pilihan kolam, detail terapi, serta ketersediaan pelatih harus dipastikan langsung dengan pengelola SAC. Tidak ada klaim sertifikasi atau jaminan hasil.
- Logo tipografis SAC dan foto ilustrasi merupakan usulan desain, bukan logo resmi atau bukti fasilitas. Ganti dengan aset resmi sebelum publikasi jika tersedia.
- Tidak dibuat ulasan fiktif atau harga yang belum dikonfirmasi.

## Hasil pengecekan
- Tampilan dirender di Chromium pada lebar 1440, 768, 375, dan 320 px.
- Semua foto lokal dan font berhasil dimuat; tidak ditemukan overflow horizontal atau error JavaScript pada pengujian viewport tersebut.
- Dropdown menu mobile, form dengan program otomatis, Escape pada modal, FAQ, penanda jadwal, serta URL WhatsApp diuji. Pengiriman pesan asli dan ketersediaan slot tidak diuji.
- Tampilan statis dapat dibuka secara lokal dengan file CSS terkompilasi.
- Mode animasi biasa: seluruh 20 elemen reveal berhasil muncul saat digulir, dan hero selesai tampil. Mode reduced motion diuji pada empat viewport.
