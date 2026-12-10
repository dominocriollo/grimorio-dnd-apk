# Grimorio D&D 2024 para Android

Este repositorio convierte la app **Grimorio D&D 2024** (un solo archivo HTML) en una app de Android (APK).
Cada vez que se sube un cambio, GitHub compila el APK solo.

## Cómo bajar e instalar el APK en tu celular

1. En el celular, entrá a este repositorio en GitHub (con tu cuenta iniciada).
2. Tocá **Releases** (a la derecha, o abajo en el celu) y elegí **Grimorio D&D (última versión)**.
3. Descargá **Grimorio-DnD.apk**.
4. Abrí el archivo descargado. Android te va a pedir permiso para "instalar apps de origen desconocido" para tu navegador: aceptalo.
5. Tocá **Instalar**. Si aparece un aviso de Play Protect, elegí **Instalar de todas formas** (sale porque la app no viene de la Play Store).

Para actualizar, repetí los mismos pasos: se instala encima y tus personajes se mantienen.

## Cómo actualizar la app

1. Reemplazá `app-src/grimorio.html` por la versión nueva (en GitHub: abrir la carpeta `app-src` → **Add file** → **Upload files**).
2. Guardá el cambio (**Commit changes**).
3. Esperá unos 5 minutos: en la pestaña **Actions** vas a ver la compilación. Cuando termine con ✅, el APK nuevo está en **Releases**.

También podés compilar a mano: **Actions** → **Compilar APK** → **Run workflow**.

## Notas

- Los personajes se guardan en el celular (almacenamiento local de la app).
- Al abrir la app aparece la carátula y, la primera vez, la bienvenida: crear cuenta (Google o email) o entrar como invitado. Con cuenta, los héroes se guardan en la nube (Firebase).
- Sin internet la app funciona igual; solo cambian las tipografías.

## Para quien programe

- `app-src/grimorio.html`: la app original.
- `app-src/bienvenida.js`: carátula y pantalla de bienvenida del APK (Google, registro con email dentro de la app, o invitado). Usa `app-src/logo.svg` y la tipografía `app-src/cinzel.woff2`.
- `scripts/preparar.js`: la copia a `www/index.html` y le agrega `app-src/firebase-puente.js` (login con Google y Firestore) si existe `android/app/google-services.json`.
- `android/`: proyecto Android generado con Capacitor 9 (`npm run sync` lo actualiza; requiere Node 24).
