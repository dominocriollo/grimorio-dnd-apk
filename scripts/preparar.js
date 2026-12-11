// Copia la app (app-src/grimorio.html) a www/index.html para empaquetarla en el APK.
// Si existe android/app/google-services.json, agrega el puente de Firebase (login con Google
// y guardado en la nube) y la carátula con la bienvenida. Si no existe, oculta el botón de login porque no funcionaría.
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(raiz, 'app-src', 'grimorio.html'), 'utf8');
const conFirebase = fs.existsSync(path.join(raiz, 'android', 'app', 'google-services.json'));
let extra;
if (conFirebase) {
  const puente = fs.readFileSync(path.join(raiz, 'app-src', 'firebase-puente.js'), 'utf8');
  // Carátula y bienvenida (registro o invitado), con el logo y la tipografía incrustados.
  const logo = fs.readFileSync(path.join(raiz, 'app-src', 'logo.svg'), 'utf8')
    .replace(/<svg [^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg"><symbol id="bvlogo" viewBox="0 0 512 512">')
    .replace(/<\/svg>\s*$/, '</symbol></svg>');
  const fuente = fs.readFileSync(path.join(raiz, 'app-src', 'cinzel.woff2')).toString('base64');
  const bienvenida = fs.readFileSync(path.join(raiz, 'app-src', 'bienvenida.js'), 'utf8')
    .replace('var LOGO = __LOGO__', () => 'var LOGO = ' + JSON.stringify(logo))
    .replace('var FONT = __FONT__', () => 'var FONT = ' + JSON.stringify(fuente));
  // Núcleo de Capacitor (registerPlugin): el puente lo necesita para hablar con los plugins
  // nativos. Sin esto, el login, la carátula y el micrófono no funcionan dentro del APK.
  const nucleo = fs.readFileSync(path.join(raiz, 'node_modules', '@capacitor', 'core', 'dist', 'capacitor.js'), 'utf8')
    .replace(/\/\/# sourceMappingURL=.*$/m, '');
  extra = '<script>\n' + nucleo + '\n</script>\n<script>\n' + puente + '\n</script>\n<script>\n' + bienvenida + '\n</script>';
} else {
  extra = '<style>/* APK sin Firebase: sin login */ .gbtn{display:none!important}</style>';
}
// El puente tiene que cargarse antes que el código de la app.
html = html.replace('</head>', extra + '\n</head>');
fs.mkdirSync(path.join(raiz, 'www'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'www', 'index.html'), html);
console.log('www/index.html listo (' + Math.round(html.length / 1024) + ' KB, Firebase: ' + (conFirebase ? 'sí' : 'no') + ')');
