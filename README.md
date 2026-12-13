# Homestay Ledger — by MASIKI

Aplikasi web Single Page Application (SPA) pembukuan keuangan homestay multi-mata uang (**EGP, IDR, USD, SAR**) dengan antarmuka **Adaptive iOS-Inspired Liquid Glass** (Default Dark + Multi-Theme), penyimpanan lokal browser (*LocalStorage*), ekspor **Excel (.xlsx)** berformat identik dengan spreadsheet referensi, ekspor **PDF (.pdf)** rapi, serta dukungan kompilasi otomatis menjadi aplikasi native **Android (APK)** dan **iOS** via **CapacitorJS + GitHub Actions**.

---

## Fitur Utama

1. **Dashboard Keuangan Multi-Mata Uang Real-Time**
   - Pemantauan otomatis saldo akhir bersih untuk **EGP (Le)**, **IDR (Rp)**, **USD ($)**, dan **SAR (Riyal)**.
   - Kalkulasi otomatis **Sisa Saldo Sebelum Bagi Hasil**, **Upah Pengurus (`40% × USD Pemasukan Tamu`)**, dan **Sisa Saldo Homestay Sebenarnya**.
2. **Input Hybrid Smart Dropdown + Manual**
   - Memulai dengan **0 data transaksi**, namun seluruh daftar keterangan operasional homestay sudah terisi sebagai **preset default** di dropdown agar pencatatan langsung cepat.
   - Mendukung **ketik manual bebas**, **tambah item baru ke dropdown**, maupun **hapus item dropdown** kapan saja.
3. **Cetak Laporan 2 Opsi Sekali Klik**
   - **Export Excel (`.xlsx`)**: Menghasilkan file spreadsheet lengkap dengan warna header hijau *Debit* & merah muda *Credit*, highlight kuning *Upah Pengurus*, highlight biru *Sisa Saldo Sebenarnya*, serta lencana oranye *SAR* persis seperti format pembukuan homestay.
   - **Export PDF (`.pdf`)**: Laporan landscape siap cetak/kirim ke pemilik homestay.
4. **Kustomisasi Penuh & Multi-Theme Liquid Glass**
   - Ubah **Nama Aplikasi**, **Subjudul**, dan **Logo/Icon** (pilih ikon atau upload foto/logo homestay Anda).
   - Default tema **Dark Liquid Glass** dengan opsi beralih ke **Light Mode**, pilihan palet ambient (*Liquid Ocean, Aurora Emerald, Graphite Violet, Cairo Sand*), serta tingkat intensitas blur kaca.
5. **100% Browser Storage + Backup/Restore JSON**
   - Tidak membutuhkan server/database eksternal sehingga gratis di-host di **GitHub Pages** dan tetap berjalan lancar secara offline.

---

## Cara Menjalankan di Lokal

```bash
npm install
npm run dev
```

---

## Cara Deploy ke GitHub Pages & Build Android/iOS Otomatis

1. Buat repository baru di GitHub (misalnya `homestay-ledger`).
2. Extract file ZIP ini dan push seluruh isinya ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Homestay Ledger by MASIKI"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/homestay-ledger.git
   git push -u origin main
   ```
3. **Mengaktifkan GitHub Pages**:
   - Buka tab **Settings → Pages** di repository GitHub Anda.
   - Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
   - Workflow `.github/workflows/deploy-pages.yml` akan otomatis mem-build dan menayangkan web app Anda.
4. **Mengunduh Aplikasi Native Android (`.apk`) & iOS**:
   - Buka tab **Actions** di GitHub Anda, pilih workflow **Build Native Android (APK) & iOS (Capacitor)**.
   - Setelah proses selesai, unduh file **`HomestayLedger-MASIKI-Android-APK`** langsung pada bagian **Artifacts** untuk diinstal di HP Android!

---

*Dibuat oleh **by MASIKI***
