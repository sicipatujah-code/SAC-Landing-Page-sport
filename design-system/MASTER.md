# Analisis visual dan design system — SAC

## Bedah referensi Clearpool (berdasarkan tangkapan layar)
- **Style:** premium modern editorial, bersih, berorientasi fotografi kolam. Warna putih, teal/air, dan charcoal dengan aksen aqua.
- **Tipografi:** hero berupa display sans-serif sangat besar, berat, kapital, dengan tracking rapat. Judul seksi berupa sans-serif geometris tegas dalam sentence/uppercase campuran. Body kecil dan ringan untuk mendukung narasi. Jenis font asli tidak dapat dipastikan hanya dari screenshot; Manrope dan DM Sans dipilih sebagai padanan nuansa yang dapat digunakan dengan lisensi terbuka.
- **Komposisi:** foto full-bleed dalam kontainer bersudut membulat; judul besar di atas visual, section dengan kontras antara bidang putih dan aqua pucat; layout editorial berupa split grids, kartu gambar, panel kepercayaan, dan footer gelap.
- **Hirarki:** hero dominan, subjudul dan CTA ringkas, lalu detail layanan, bukti kepercayaan, informasi tambahan, CTA lanjutan.
- **Detail UI:** radius konsisten, garis pemisah tipis, label ringkas, tombol pill, dan elevasi yang ringan. Foto membawa konteks emosional; tidak banyak ornamen.
- **Keterbatasan analisis:** screenshot adalah gambar statis sehingga jenis font, ukuran asli, animasi, dan breakpoint situs asal tidak dapat diidentifikasi secara pasti.

## Adaptasi original untuk Swim Academy Center
Tujuan utama: mengubah calon peserta yang tertarik menjadi percakapan WhatsApp untuk memilih program dan jadwal. Audience: orang tua peserta anak, pemula remaja/dewasa, calon atlet, serta peserta persiapan TNI/Polri.

Alur: navigasi → hero → informasi utama → 5 program latihan → tentang SAC dan bukti publik → jadwal/lokasi → FAQ → CTA → footer. Desain tidak menyusun ulang seluruh layout Clearpool secara identik; meminjam bahasa visual premium aquatic dan membuat pola konten sesuai bisnis edukasi olahraga.

### Warna
| Peran | Hex |
|---|---|
| Latar | #F8FAF9 |
| Teks utama | #142A2A |
| Teks pendukung | #536766 |
| Primary / CTA | #0B5351 |
| Dark teal | #083B3B |
| Accent | #A4E2D9 |
| Surface tint | #EAF5F3 |
| Border | #DBE7E5 |
| Footer | #142827 |

### Tipografi dan spacing
- Heading: Manrope Bold, tracking negatif sekitar -0.065em; hero lebih rapat.
- Body: DM Sans Regular dan Bold; 15–17 px dengan line-height 1.5–1.65.
- Radius hero/panel 24–30 px; kartu 15–23 px; CTA pill.
- Kontainer maksimum 1380 px; section desktop 100 px vertikal, mobile 62 px.
- Responsif: grid program 3 kolom desktop → 2 kolom tablet → 1 kolom mobile; navigasi drawer di bawah 701 px.

### Motion, aksesibilitas, dan interaksi
- Entrance hero bertahap; reveal berbasis IntersectionObserver; stagger pendek; hover transform ringan; accordion native; progress indicator; dialog modal native.
- Menghormati prefers-reduced-motion dan tidak menyembunyikan konten jika JavaScript mati.
- Navigasi keyboard/focus visible, elemen semantik, teks alternatif untuk foto bermakna, form berlabel, Escape untuk dialog dan menu.
- CTA membawa calon peserta ke WhatsApp; form mengisi pesan awal berdasarkan program.
- Rating dan berita didasarkan pada data publik, bukan testimoni buatan.
- Foto baru merupakan ilustrasi AI; logo SAC adalah mark konseptual, bukan aset resmi. Jangan menyajikan ilustrasi sebagai dokumentasi.
