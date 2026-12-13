# PitchLab — versi APK (Android)

Aplikasi web `src/index.html` dibungkus dengan **Capacitor** menjadi APK. Hasil build berjalan **offline**
(Tailwind dan font dibundel lokal, bukan dari CDN). Penyimpanan video, PNG, dan proyek memakai
menu simpan/bagikan Android.

Proyek ini belum bisa saya build menjadi APK di lingkungan saya (tanpa internet dan tanpa Android SDK),
jadi pilih salah satu cara di bawah.

## Cara A — Tanpa install apa pun (GitHub, paling mudah)
1. Buat repo baru di GitHub, lalu upload seluruh isi folder ini (termasuk `.github`).
2. Buka tab **Actions** → **Build APK** → **Run workflow**.
3. Setelah selesai (± 5–8 menit), unduh artifact **PitchLab-debug-apk** → ekstrak → `app-debug.apk`.
4. Kirim ke HP, buka, izinkan "Instal dari sumber tidak dikenal".

## Cara B — Di komputer sendiri
Syarat: Node.js 18+, JDK 17, Android SDK (atau Android Studio).
```bash
npm install
npm run apk
# hasil: android/app/build/outputs/apk/debug/app-debug.apk
```
Untuk membuka di Android Studio: `npx cap open android`.

## Mengubah aplikasi
Edit `src/index.html`, lalu ulangi build. Nama paket, `com.pitchlab.tactics`, bisa diubah di `capacitor.config.json`
sebelum menjalankan `npx cap add android`. Ikon ada di `resources/icon-only.png` (1024×1024).

## APK rilis (Play Store)
APK di atas adalah **debug** (ditandatangani kunci debug). Untuk rilis, buat keystore dan jalankan
`./gradlew assembleRelease` atau `bundleRelease` dari folder `android/`, lalu tanda tangani sesuai panduan Android.
