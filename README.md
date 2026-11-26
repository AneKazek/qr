# QR Generator

Masukkan link HTTP atau HTTPS, pilih **Buat QR**, lalu **Unduh PNG**. Aplikasi memproses link di browser. Refresh mengosongkan input dan hasil. File PNG yang sudah diunduh tetap ada di perangkat.

## Coba lokal

Buka `index.html` di browser. Semua aset sudah ada di repo.

## GitHub Pages

Push file proyek ke GitHub. Di **Settings → Pages**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/(root)`. Klik **Save**. Aset memakai path relatif agar situs berfungsi di subpath repo. [Panduan GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Mesin QR menggunakan [Project Nayuki QR Code generator v1.8.0](https://github.com/nayuki/QR-Code-generator/releases/tag/v1.8.0) dengan lisensi MIT yang disertakan di `vendor/qrcodegen.js`.
