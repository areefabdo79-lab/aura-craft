# AURA CRAFT — Android App Preparation

This package is the Android-ready Godot project, not a compiled APK.

## Build the APK
1. Install Godot 4.3 (matching the project's feature version).
2. In Godot Editor, install the matching Export Templates.
3. Configure Android SDK/JDK in Editor Settings → Export → Android.
4. Open this project folder (`project.godot`).
5. Choose Project → Export → Android.
6. Export to `build/AURA_CRAFT.apk`.

The export preset targets 64-bit ARM Android (`arm64-v8a`) and enables Internet permission.

## Hosting
The game client still runs on Android. The Node.js server is deployed separately to your hosting panel using `npm start`.
The game uploads local world saves to the configured `server_url` in `scripts/game_config.gd`.

## Important limitations
- This environment did not have Godot or Android SDK/export templates available, so no APK has been compiled or device-tested.
- The existing in-game touch buttons support movement/actions, but touch-drag camera look is not implemented yet.
- The hosting API is a save-storage service, not multiplayer or a dedicated 3D simulation server.
- For Android networking, prefer an HTTPS endpoint. If the host only exposes plain HTTP, Android cleartext/network-security settings may need additional configuration before uploads work.
