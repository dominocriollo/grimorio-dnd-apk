// Copia la app (app-src/grimorio.html) a www/index.html para empaquetarla en el APK.
// En el APK no existe el login de Claude, así que se oculta ese botón.
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(raiz, 'app-src', 'grimorio.html'), 'utf8');
const extra = '<style>/* APK: sin login de Claude */ .gbtn{display:none!important}</style>';
html = html.replace('</head>', extra + '</head>');
fs.mkdirSync(path.join(raiz, 'www'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'www', 'index.html'), html);
console.log('www/index.html listo (' + Math.round(html.length / 1024) + ' KB)');
