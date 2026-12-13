#!/usr/bin/env bash
# Build APK debug secara lokal. Butuh: Node 18+, JDK 17, Android SDK (ANDROID_HOME terpasang).
set -euo pipefail
cd "$(dirname "$0")/.."
npm install
npm run build:web
[ -d android ] || npx cap add android
npx capacitor-assets generate --android --assetPath resources || true
npx cap sync android
# izinkan layar menyala & orientasi bebas (default), tema gelap saat startup
sed -i 's#<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">#<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">\n        <item name="android:windowBackground">@android:color/black</item>#' android/app/src/main/res/values/styles.xml || true
cd android && ./gradlew assembleDebug
echo
echo "APK: android/app/build/outputs/apk/debug/app-debug.apk"
