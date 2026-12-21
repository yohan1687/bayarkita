# BayarKita — Pembayaran Tagihan & Top-Up

## Nama Aplikasi
**BayarKita**

## Deskripsi Singkat
BayarKita adalah aplikasi web frontend untuk simulasi pembayaran berbagai layanan, seperti tagihan PLN, PDAM, internet, biaya kuliah/SPP, serta pembelian pulsa dan paket data. Aplikasi ini dibuat menggunakan HTML5, CSS3, dan Vanilla JavaScript ES6+. Seluruh transaksi dan data pelanggan merupakan simulasi untuk demonstrasi, bukan pembayaran sungguhan.

## Teknologi
- **HTML5** — struktur halaman dan elemen formulir.
- **CSS3** — Flexbox, Grid, Custom Properties (variabel CSS), dan media queries untuk tampilan responsif.
- **Vanilla JavaScript ES6+** — interaksi DOM, event handling, dan logika simulasi tanpa framework JavaScript.
- **LocalStorage** — penyimpanan data simulasi pada browser.

## Cara Menjalankan
1. Ekstrak ZIP proyek.
2. Buka folder `bayarkita_html_css`.
3. Buka file `index.html` menggunakan browser (misalnya Google Chrome atau Microsoft Edge).
4. Jika browser membatasi fitur tertentu ketika file dibuka langsung, buka folder proyek melalui VS Code dan jalankan `index.html` menggunakan ekstensi **Live Server**.

> Beberapa font atau aset eksternal yang dimuat melalui CDN mungkin memerlukan koneksi internet.

## Daftar Fitur
- Dashboard dan ringkasan saldo simulasi.
- Pemeriksaan tagihan PLN, PDAM, internet, dan seminar/event menggunakan data contoh.
- Simulasi metode pembayaran Virtual Account, QRIS, dan Teller/Kasir.
- Pemeriksaan dan simulasi pembayaran cicilan kuliah/SPP berdasarkan NIM atau kode tagihan.
- Simulasi isi pulsa dan pembelian paket data.
- Riwayat transaksi.
- Penyimpanan data simulasi menggunakan LocalStorage.
- Profil pengguna dan mode gelap.
- Tampilan responsif untuk desktop dan perangkat mobile.

## Screenshot Tampilan

### Desktop
![BayarKita Desktop](screenshots/screenshot-desktop.webp)

### Mobile
![BayarKita Mobile](screenshots/screenshot-mobile.webp)

## Link Demo
Aplikasi BayarKita dapat diakses melalui link berikut:

https://yohan1687.github.io/bayarkita/

## Video Demo (Opsional, 2–5 Menit)
Video demo dapat memperlihatkan dashboard, pemeriksaan tagihan, simulasi pembayaran SPP, pembelian pulsa/paket data, serta riwayat transaksi.

- **Link video:** https://drive.google.com/file/d/1i-M_O86tGaqDr-PlgRxiYXjPep34ZiEy/view?usp=sharing

## Catatan
- BayarKita merupakan simulasi frontend. Aplikasi tidak memproses pembayaran uang sungguhan dan tidak terhubung ke bank atau penyedia layanan.
- Data LocalStorage tersimpan pada browser/perangkat yang digunakan.
