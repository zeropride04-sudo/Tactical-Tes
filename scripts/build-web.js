// Membuat folder www/ yang 100% offline dari src/index.html:
//  - mengganti Tailwind CDN dengan CSS hasil build lokal
//  - mengganti Google Fonts dengan font lokal (@fontsource)
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.join(__dirname, '..');
const src = path.join(root, 'src', 'index.html');
const www = path.join(root, 'www');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'fonts'), { recursive: true });

// 1) Tailwind -> app.css
fs.writeFileSync(path.join(root, 'scripts', '_tw.css'), '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
execSync(`npx tailwindcss -c tailwind.config.js -i scripts/_tw.css -o www/app.css --minify`, { cwd: root, stdio: 'inherit' });
fs.rmSync(path.join(root, 'scripts', '_tw.css'));

// 2) Font lokal
const wanted = [
  ['manrope', [500, 600, 700, 800]],
  ['jetbrains-mono', [700, 800]]
];
const familyName = { 'manrope': 'Manrope', 'jetbrains-mono': 'JetBrains Mono' };
let fontCss = '';
for (const [pkg, weights] of wanted) {
  for (const w of weights) {
    const file = `${pkg}-latin-${w}-normal.woff2`;
    const from = path.join(root, 'node_modules', '@fontsource', pkg, 'files', file);
    if (!fs.existsSync(from)) { console.warn('! font tidak ditemukan, dilewati:', file); continue; }
    fs.copyFileSync(from, path.join(www, 'fonts', file));
    fontCss += `@font-face{font-family:'${familyName[pkg]}';font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${file}) format('woff2');}\n`;
  }
}
fs.writeFileSync(path.join(www, 'fonts.css'), fontCss);

// 3) HTML
let html = fs.readFileSync(src, 'utf8');
html = html.replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, '<link rel="stylesheet" href="app.css">');
html = html.replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts.css">');
if (/cdn\.tailwindcss\.com|fonts\.googleapis\.com/.test(html)) { console.error('Masih ada referensi CDN di HTML!'); process.exit(1); }
fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('OK: www/ siap (offline).');
