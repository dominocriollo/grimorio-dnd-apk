// Puente entre la app y Firebase (solo dentro del APK).
// La app original usa window.claude.use('db') y window.claude.use('user') para guardar en la nube.
// Acá se imitan esas dos funciones con Firebase: login de Google + base de datos Firestore.
(function () {
  var Cap = window.Capacitor;
  if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return;
  var Auth = Cap.registerPlugin('FirebaseAuthentication');
  var Fs = Cap.registerPlugin('FirebaseFirestore');

  function usuarioActual() {
    return Auth.getCurrentUser().then(function (r) { return r && r.user; }).catch(function () { return null; });
  }

  function coleccion(ruta) {
    return {
      get: function () {
        return Fs.getCollection({ reference: ruta }).then(function (r) {
          return { docs: (r.snapshots || []).map(function (s) { return { id: s.id, data: function () { return s.data; } }; }) };
        });
      },
      doc: function (id) {
        var ref = ruta + '/' + id;
        return {
          set: function (datos) { return Fs.setDocument({ reference: ref, data: datos }); },
          delete: function () { return Fs.deleteDocument({ reference: ref }); }
        };
      }
    };
  }

  window.claude = {
    use: function (que) {
      return usuarioActual().then(function (u) {
        if (!u) return null;
        if (que === 'user') {
          return {
            id: function () { return Promise.resolve(u.uid); },
            me: function () { return Promise.resolve({ name: u.displayName || u.email || '', avatarUrl: u.photoUrl || '' }); }
          };
        }
        if (que === 'db') return { collection: coleccion };
        return null;
      });
    }
  };

  // El botón "Iniciar sesión con Google" abre el login nativo de Google y recarga la app.
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.gbtn');
    if (!b) return;
    e.preventDefault();
    Auth.signInWithGoogle()
      .then(function () { location.reload(); })
      .catch(function (err) {
        var msg = (err && err.message) || String(err);
        if (!/cancel/i.test(msg)) alert('No se pudo iniciar sesión: ' + msg);
      });
  }, true);
})();
