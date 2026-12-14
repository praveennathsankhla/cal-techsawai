# VerseLock

Android app that displays a religious verse on the lock screen.

## Modes
- Random — picks from all verses
- Geeta — Bhagavad Gita shlokas
- Ramayana — Ramayana verses
- Motivation — motivational quotes
- Christian — Bible verses
- Other Religions — Quran, Guru Granth Sahib, Buddhist texts, etc.

## Features
- Choose mode from the main screen.
- Preview the lock screen view.
- Toggle "Show verses on lock screen" to start a foreground service that listens for screen-on events and displays a verse over the lock screen.
- Service restarts after reboot if enabled.

## Build
```
export ANDROID_HOME=/home/praveen/Android/Sdk
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64
./gradlew assembleDebug
```
APK: `app/build/outputs/apk/debug/app-debug.apk`
