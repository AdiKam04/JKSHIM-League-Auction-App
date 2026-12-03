# Cricket League Auction

A desktop-ready cricket league auction manager for organising student and alumni player auctions. Use it directly in a browser, launch it on Linux with the included shell script, or build a Windows `.exe` installer.

## Features

- Create teams and set their budgets.
- Register students and alumni with roles, base prices, achievements and photos.
- Arrange auction order and run live bidding with configurable increments.
- Sell players, mark players unsold, and auction unsold players again.
- Track team balances, spending and purchased players.
- View highest bids and auction results.
- Customise the heading, application colours, and logo.
- Add a configurable coloured halo around the uploaded league logo (colour picker and strength slider in Settings).
- Back up and restore auction data using JSON.
- Export auction summaries and results to Excel.
- Responsive layout with light/dark colour support.

## Run in a browser

Run `npm install` once in the project folder, then open `index.html` in a modern browser. Data is stored locally in that browser profile. Keep JSON backups before clearing browser data or moving to another computer.

Excel export uses a locally installed copy of SheetJS (bundled as an application dependency). The packaged desktop application does not need an internet connection for Excel export. For direct browser use from this source folder, run `npm install` once so the local SheetJS file is present; after that, the app can be used offline.

## Linux (Fedora and other distributions)

Install Node.js LTS and npm, extract this repository, then run:

```bash
chmod +x run.sh
./run.sh
```

The script installs project dependencies on first launch and starts the desktop application. This is the Linux `.sh` launcher requested for this project.

## Build the Windows EXE installer

On a Windows computer with Node.js LTS installed, open the project folder in PowerShell or Command Prompt and run:

```powershell
npm install
npm run dist:win
```

Alternatively, double-click `build-windows.bat`. The installer is generated in `dist/` as a Windows setup `.exe`.

The Windows installer should be built on Windows. GitHub Actions can also build it for you: push the repository to GitHub, open **Actions → Build Windows installer**, and run the workflow. Download the generated artifact when the workflow completes.

## GitHub setup (public repository)

Create a **public**, empty repository on GitHub. From this project folder run:

```bash
git init
git add .
git commit -m "Initial release: Cricket League Auction"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cricket-league-auction.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not commit `node_modules/` or `dist/`; they are excluded by `.gitignore`.

## Data and privacy

Auction data is stored locally in the browser's local storage on the device/profile where the app is used. Team and player photos and the league logo are stored as image data in that local data. Use **Backup** to download a JSON backup and **Restore** to load it later. The project does not include a server or cloud sync.

## Project structure

```text
cricket-league-auction/
├── .github/workflows/build.yml
├── .gitignore
├── LICENSE
├── README.md
├── index.html
├── main.js
├── package.json
├── run.sh
└── build-windows.bat
```

## Credits and acknowledgements

- **Project creator and maintainer:** Aditya Kamath.
- **AI development assistance:** Claude by Anthropic was used as an AI assistant during development and documentation. Product direction, requirements, review, and release decisions remain with the project creator.
- **Excel support:** SheetJS Community Edition (`xlsx`), installed locally as a project dependency.

The Claude acknowledgement is a contribution note, not a claim that Anthropic or Claude owns, sponsors, or officially endorses this project.

## License

MIT. See [LICENSE](LICENSE).
