# Build AURA CRAFT APK from your Android phone (no PC)

This project includes a GitHub Actions workflow at:
`.github/workflows/export-android.yml`

## Steps from Chrome on Android
1. Create/sign in to a GitHub account at https://github.com.
2. Create a new **private** repository named `aura-craft`.
3. In the repository, choose **Add file → Upload files**.
4. Extract the ZIP on your phone first, then upload the project contents (including the hidden `.github` folder). If the GitHub mobile upload screen hides dot-folders, use Chrome's **Desktop site** mode.
5. Commit the uploaded files.
6. Open the repository's **Actions** tab.
7. Select **Build AURA CRAFT Android APK** → **Run workflow**.
8. Wait for the workflow to finish successfully.
9. Open that completed run, scroll to **Artifacts**, and download `AURA-CRAFT-Android`.
10. Extract the downloaded artifact ZIP to get `AURA_CRAFT.apk`.

## Notes
- The workflow builds a debug APK, suitable for testing and direct installation; it is not a Play Store release.
- GitHub may ask you to verify your account or enable Actions.
- The workflow has not been run in this environment. If it fails, share the Actions error log and it can be corrected.
- Ensure all project files, including `.github/workflows/export-android.yml`, are uploaded.
- This workflow expects Godot 4.3 and the Android preset named exactly `Android`.
