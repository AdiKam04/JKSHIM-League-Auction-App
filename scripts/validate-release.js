const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
if (pkg.version !== '1.6.0') throw new Error('Package version must remain 1.6.0');
const lockPath = path.join(root, 'package-lock.json');
if (fs.existsSync(lockPath)) {
  const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
  if (lock.version !== pkg.version || lock.packages?.['']?.version !== pkg.version) {
    throw new Error('Package and lockfile versions must all be 1.6.0');
  }
}
for (const f of ['index.html', 'projector.html']) {
  const main = fs.readFileSync(path.join(root, f), 'utf8');
  const web = fs.readFileSync(path.join(root, 'www', f), 'utf8');
  if (main !== web) throw new Error(`${f} and www/${f} are out of sync`);
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const marker of ['bidLog', 'setTimerEnabled', 'squadLimits', 'Auction intelligence', 'auc7_recovery']) {
  if (!html.includes(marker)) throw new Error(`Missing expected feature marker: ${marker}`);
}
for (const f of ['main.js', 'preload.js']) {
  if (!fs.existsSync(path.join(root, f))) throw new Error(`Missing required desktop file: ${f}`);
}
console.log('Static release validation passed. This does not replace runtime/device testing.');
