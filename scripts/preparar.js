// Copia la app (app-src/grimorio.html) a www/index.html para empaquetarla en el APK.
// Si existe android/app/google-services.json, agrega el puente de Firebase (login con Google
// y guardado en la nube). Si no existe, oculta el botón de login porque no funcionaría.
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(raiz, 'app-src', 'grimorio.html'), 'utf8');
const conFirebase = fs.existsSync(path.join(raiz, 'android', 'app', 'google-services.json'));
let extra;
if (conFirebase) {
  const puente = fs.readFileSync(path.join(raiz, 'app-src', 'firebase-puente.js'), 'utf8');
  extra = '<script>\n' + puente + '\n</script>';
} else {
  extra = '<style>/* APK sin Firebase: sin login */ .gbtn{display:none!important}</style>';
}
// El puente tiene que cargarse antes que el código de la app.
html = html.replace('</head>', extra + '\n</head>');
fs.mkdirSync(path.join(raiz, 'www'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'www', 'index.html'), html);
console.log('www/index.html listo (' + Math.round(html.length / 1024) + ' KB, Firebase: ' + (conFirebase ? 'sí' : 'no') + ')');
