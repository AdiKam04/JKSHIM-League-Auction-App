# Cricket League Auction

An offline desktop app for running a local league cricket auction (students and alumni).

## Features
- Teams with logos and budgets, students/alumni with photos, speciality and achievements
- Live auction: Start auction, bid up or down in steps (1 L to 1 Cr), tap the winning team to sell
- Budgets deducted automatically, balances editable, unsold pool for bidding again
- Adjustable auction order, results of highest bids, custom colours, heading and logo
- Excel export (one sheet per team plus Unsold) and full Backup / Restore (includes photos)
- **Projector mode (v1.4.0):** a separate display window for a second monitor or projector with big photos, live bid, bidding team, SOLD / UNSOLD animations and a live leaderboard, with no controls
- **Undo history (v1.4.0):** undo a sale, an unsold mark or a skip; budgets and status are restored; recent actions are listed

## Run it
Needs [Node.js](https://nodejs.org).

- Windows: double-click `run.bat`
- Linux / Mac: `bash run.sh`

## Build an app
- Windows: double-click `build.bat` and take `dist/CricketAuction.exe`
- Linux / Mac: `bash build.sh` and take the file from `dist/`

## Build on GitHub (no local setup)
1. Open the **Actions** tab, choose **Build desktop apps**, click **Run workflow**.
2. When it finishes, download the Windows, Linux or Mac file from the run's **Artifacts**.

## Notes
- Data is stored inside the app on that computer. Use **Backup** before moving to another computer and **Restore** there.
- Build the Windows exe on Windows, the Mac app on a Mac and the Linux app on Linux (the GitHub workflow does all three).

## Projector
Click **📽 Projector** at the top of the app. In the desktop app it opens full screen on the second monitor automatically. In a browser, drag the window to the projector and press **F** (or double-click) for full screen. Click the button again to close it. It works fully offline and needs `projector.html` next to `index.html`.
