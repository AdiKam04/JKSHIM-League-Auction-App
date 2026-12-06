# Android build – Cricket Player Auction

This adds an Android tablet build alongside the existing Electron desktop app.

## Tablet behaviour
- The existing auction controls remain the operator screen.
- The Projector button becomes **Audience display**.
- Audience display opens `projector.html` inside a full-screen in-app view.
- **Back to auction controls** returns to the operator screen.
- Both pages share the same WebView origin, local storage and BroadcastChannel.

## Build with GitHub Actions
1. Commit/push this project to the repository's `main` branch.
2. Open GitHub → Actions → **Build Android APK**.
3. Choose **Run workflow** (or push a change to one of the watched files).
4. Download the `cricket-player-auction-android-apk` artifact.
5. Extract `app-debug.apk` and install it on the Android tablet.

The workflow uses a debug APK for convenient testing. A Play Store / public distribution release should use a securely signed release build; do not commit signing keys or passwords.

## Important testing notes
This first Android build is a compatibility build, not yet a fully verified Android release. Test on the actual tablet:
- add teams and players, including photos
- start bidding, sell/mark unsold, undo and finish the auction
- switch into Audience display and back
- verify the live bid, sold/unsold overlays and leaderboard update
- export Excel and create/restore a JSON backup

The desktop version's browser download mechanism may need Android-specific file handling if downloads do not save correctly in the tablet's Downloads folder. The app stores auction data locally in the app's WebView storage; uninstalling the app may erase it, so export backups regularly.
