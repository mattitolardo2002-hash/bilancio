// Genera le icone della schermata Home (public/) dal logo vettoriale.
// Il disegno lo fa Electron, che si trova nel progetto Bilancio Pro (cartella accanto).
// Si lancia con: npm run icone
import { execFileSync } from 'node:child_process';
import { copyFileSync } from 'node:fs';
import path from 'node:path';

const qui = path.resolve('.');
const pro = path.resolve('../bilancio-pro');
execFileSync('npx', ['electron', 'scripts/rendi-svg.cjs', `${qui}/scripts/logo-icona.svg`,
  `${qui}/public/apple-touch-icon.png:180`, `${qui}/public/icona-192.png:192`, `${qui}/public/icona-512.png:512`], { cwd: pro, stdio: 'inherit' });
copyFileSync('src/risorse/logo.svg', 'public/favicon.svg');
console.log('Icone aggiornate in public/');
