// Carátula y pantalla de bienvenida (solo dentro del APK).
// Al abrir la app muestra la carátula; si no hay sesión iniciada ni se eligió "invitado",
// muestra la bienvenida: Google (selector de cuentas del celular), registro con email
// o entrar como invitado. Todo ocurre dentro de la app, sin abrir el navegador.
// preparar.js reemplaza los marcadores LOGO y FONT por el logo (SVG) y la tipografía Cinzel.
(function () {
  // Si algo falla al arrancar y la pantalla queda vacía, mostrar el error para poder arreglarlo.
  var errores = [];
  window.addEventListener('error', function (e) {
    errores.push((e.message || 'Error') + (e.lineno ? ' (línea ' + e.lineno + ':' + e.colno + ')' : ''));
  });
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (document.querySelector('.view.on') || !errores.length) return;
      var d = document.createElement('div');
      d.setAttribute('style', 'position:fixed;left:12px;right:12px;top:40%;z-index:2147483600;background:#2a0c10;color:#ffd6d6;border:1px solid #ff8a8a;border-radius:16px;padding:14px 16px;font:14px/1.4 system-ui,sans-serif');
      d.textContent = 'La app no pudo arrancar. Saca una captura de este mensaje: ' + errores.slice(0, 3).join(' | ');
      document.body.appendChild(d);
    }, 3500);
  });
  var Auth = window.__grimAuth || window.__bvAuth;
  if (!Auth) return;
  var LOGO = __LOGO__;
  var FONT = __FONT__;
  var K_INV = 'grimorio-invitado', K_VISTO = 'grimorio-bv-visto';

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (_) {} return null; }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (_) {} return null; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var css = '@font-face{font-family:BvCinzel;font-weight:400 900;src:url(data:font/woff2;base64,' + FONT + ') format("woff2")}' +
    '#bv{position:fixed;inset:0;z-index:2147483000;color:#f3ecff;font:15px/1.45 Inter,system-ui,-apple-system,Roboto,sans-serif;overflow-y:auto;-webkit-tap-highlight-color:transparent;' +
    'background:radial-gradient(120% 70% at 50% 30%,#3a1a6e 0,#1c0f33 55%,#0d0717 100%) fixed #0d0717;transition:opacity .45s}' +
    '#bv.out{opacity:0;pointer-events:none}' +
    '#bv:before{content:"";position:fixed;inset:0;opacity:.05;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'40\'%3E%3Cg fill=\'none\' stroke=\'%23fff\' stroke-width=\'1.5\'%3E%3Crect x=\'1\' y=\'1\' width=\'38\' height=\'18\' rx=\'3\'/%3E%3Crect x=\'41\' y=\'1\' width=\'38\' height=\'18\' rx=\'3\'/%3E%3Crect x=\'-19\' y=\'21\' width=\'38\' height=\'18\' rx=\'3\'/%3E%3Crect x=\'21\' y=\'21\' width=\'38\' height=\'18\' rx=\'3\'/%3E%3Crect x=\'61\' y=\'21\' width=\'38\' height=\'18\' rx=\'3\'/%3E%3C/g%3E%3C/svg%3E")}' +
    '#bv *{box-sizing:border-box}' +
    '#bv .sc{position:relative;min-height:100%;display:none;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top) + 24px) 24px calc(env(safe-area-inset-bottom) + 28px);text-align:center}' +
    '#bv[data-v=s] .s,#bv[data-v=w] .w,#bv[data-v=f] .f{display:flex}' +
    '#bv .lg{display:block;filter:drop-shadow(0 14px 30px #7b3fe499)}' +
    '#bv .ttl{font:800 34px/1.12 BvCinzel,Georgia,serif;letter-spacing:.04em;margin:0;text-shadow:0 4px 18px #7b3fe4aa;color:#f3ecff}' +
    '#bv .sub{font:700 13px Inter,sans-serif;letter-spacing:.42em;color:#e0a94a;margin-top:8px;padding-left:.42em}' +
    '#bv .tl{color:#b5a7cc;font-size:14.5px;margin:16px auto 0;max-width:300px}' +
    '#bv .s{justify-content:center}' +
    '#bv .son{position:absolute;top:calc(env(safe-area-inset-top) + 14px);right:14px;width:44px;height:44px;border-radius:50%;border:0;background:#ffffff14;color:#e9e0fb;display:grid;place-items:center}' +
    '#bv .son svg{width:22px;height:22px}' +
    '#bv .hola{color:#e0a94a;font-weight:600;font-size:14.5px;margin:18px 0 0;min-height:22px}' +
    '#bv .s .lg{width:180px;height:180px;animation:bvin .9s cubic-bezier(.2,1.4,.4,1) both}' +
    '#bv .s .ttl{margin-top:26px}' +
    '#bv .torch{position:fixed;top:22%;width:10px;height:28px;border-radius:3px;background:#3b2a1a}' +
    '#bv .torch i{position:absolute;left:-6px;top:-24px;width:22px;height:28px;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 50% 70%,#fff4c8,#ffb347 45%,#e2541c 80%,transparent 82%);filter:drop-shadow(0 0 14px #ff9a2e);animation:bvfl 1.4s ease-in-out infinite alternate;transform-origin:50% 100%}' +
    '#bv .torch.l{left:24px}#bv .torch.r{right:24px}#bv .torch.r i{animation-delay:-.7s}' +
    '#bv .dots{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 56px);display:flex;gap:8px}' +
    '#bv .dots i{width:8px;height:8px;border-radius:50%;background:#8b5cf6;animation:bvdot 1.2s infinite}#bv .dots i:nth-child(2){animation-delay:.2s}#bv .dots i:nth-child(3){animation-delay:.4s}' +
    '#bv .w .lg{width:96px;height:96px;margin-top:5vh}' +
    '#bv .w .ttl{font-size:24px;margin-top:16px}' +
    '#bv .btns{display:flex;flex-direction:column;align-items:center;width:100%;margin-top:22px}' +
    '#bv button{font:inherit;cursor:pointer}' +
    '#bv .btn{width:100%;max-width:300px;min-height:50px;border-radius:999px;border:0;display:flex;align-items:center;justify-content:center;gap:10px;font:600 15.5px Inter,system-ui,sans-serif;margin-top:12px;transition:transform .15s,opacity .2s}' +
    '#bv .btn:active{transform:scale(.97)}#bv .btn[disabled]{opacity:.6}' +
    '#bv .bg{background:#fff;color:#1f1f1f}' +
    '#bv .bp{background:linear-gradient(180deg,#9a6bff,#6d3fe0);color:#fff;box-shadow:0 10px 24px -10px #8b5cf6}' +
    '#bv .bo{background:transparent;color:#e9e0fb;border:1.5px solid #6c5a8a}' +
    '#bv .lk{background:none;border:0;color:#c9b2ff;font-size:14px;margin-top:14px;padding:6px}#bv .lk b{color:#fff}' +
    '#bv .or{display:flex;align-items:center;gap:10px;width:100%;max-width:300px;color:#8f81a8;font-size:12.5px;margin:18px 0 2px}#bv .or:before,#bv .or:after{content:"";flex:1;height:1px;background:#3f3350}' +
    '#bv .sm{font-size:12.5px;color:#9d90b5;margin:10px auto 0;max-width:290px}' +
    '#bv .err{min-height:20px;color:#ffb4b4;font-size:13.5px;margin-top:12px;max-width:300px}#bv .err.ok{color:#b8f0c8}' +
    '#bv .hd{width:100%;display:flex;align-items:center;gap:12px}' +
    '#bv .bk{width:44px;height:44px;border-radius:50%;background:#ffffff14;border:0;color:#fff;font-size:26px;line-height:1;display:grid;place-items:center}' +
    '#bv .hd .lg{width:36px;height:36px;filter:none}' +
    '#bv .f .ttl{font-size:26px;margin-top:10px}' +
    '#bv form{width:100%;max-width:320px;display:flex;flex-direction:column;align-items:stretch;text-align:left}' +
    '#bv .seg{display:flex;background:#ffffff12;border-radius:999px;padding:4px;margin:20px 0 6px}' +
    '#bv .seg button{flex:1;border:0;background:none;color:#b5a7cc;padding:9px 0;border-radius:999px;font:600 14px Inter,sans-serif}#bv .seg button.on{background:#8b5cf6;color:#fff}' +
    '#bv label{display:block;font-size:12px;color:#b5a7cc;margin:14px 0 6px 4px;font-weight:600}' +
    '#bv .in{position:relative}' +
    '#bv input{width:100%;height:50px;border-radius:14px;background:#ffffff0d;border:1.5px solid #4a3c60;color:#f3ecff;font:16px Inter,system-ui,sans-serif;padding:0 14px;outline:none}' +
    '#bv input:focus{border-color:#9a6bff;box-shadow:0 0 0 3px #8b5cf633}#bv input::placeholder{color:#7d6f96}' +
    '#bv .eye{position:absolute;right:4px;top:3px;width:44px;height:44px;border:0;background:none;color:#b5a7cc;display:grid;place-items:center}' +
    '#bv .nt{font-size:12px;color:#9d90b5;margin:7px 0 0 4px}' +
    '#bv form .btn{max-width:none;margin-top:20px}' +
    '#bv .f.entrar .soloc,#bv .f.crear .soloe{display:none}' +
    '#bv .spin{width:18px;height:18px;border-radius:50%;border:2.5px solid currentColor;border-right-color:transparent;animation:bvsp .7s linear infinite}' +
    '@keyframes bvin{from{opacity:0;transform:scale(.8)}}@keyframes bvfl{to{transform:scale(1.08,.92) rotate(3deg)}}@keyframes bvdot{50%{opacity:.25}}@keyframes bvsp{to{transform:rotate(360deg)}}' +
    '@media (prefers-reduced-motion:reduce){#bv *{animation:none!important}}';
  var cssTarjeta =
    '#acct.off{display:none!important}' +
    '.bv-acct{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}' +
    '.bv-acct button{border:1.5px solid color-mix(in srgb,currentColor 35%,transparent)!important;background:transparent!important;color:inherit!important;border-radius:999px;padding:8px 14px;font:600 13.5px Inter,system-ui,sans-serif;cursor:pointer}';

  var G = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
  var L = function (cls) { return '<svg class="lg ' + (cls || '') + '" aria-hidden="true"><use href="#bvlogo"/></svg>'; };

  var html =
    '<div style="position:absolute;width:0;height:0;overflow:hidden">' + LOGO + '</div>' +
    '<section class="sc s" aria-label="Grimorio D&amp;D 2024">' +
      '<span class="torch l"><i></i></span><span class="torch r"><i></i></span>' +
      L() + '<p class="ttl">GRIMORIO</p><div class="sub">D&amp;D 2024</div>' +
      '<p class="tl">Tus héroes, tus conjuros y todas las reglas, en el bolsillo.</p>' +
      '<p class="hola"></p>' +
      '<div class="dots"><i></i><i></i><i></i></div>' +
      '<button class="son" data-a="sonido" aria-label="Silenciar la música"></button>' +
    '</section>' +
    '<section class="sc w">' +
      L() + '<p class="ttl">¡Bienvenido,<br>aventurero!</p>' +
      '<p class="tl">Crea tu cuenta para guardar tus héroes en la nube y verlos en cualquier celu o compu.</p>' +
      '<div class="btns">' +
        '<button class="btn bg" data-a="google">' + G + '<span>Continuar con Google</span></button>' +
        '<button class="btn bp" data-a="crear">Registrarme con email</button>' +
        '<button class="lk" data-a="entrar">¿Ya tienes cuenta? <b>Inicia sesión</b></button>' +
        '<div class="err" data-e="w" role="alert"></div>' +
        '<div class="or">o</div>' +
        '<button class="btn bo" data-a="invitado">Entrar como invitado</button>' +
        '<p class="sm">Como invitado tus héroes se guardan solo en este celular. Cada vez que abras la app vas a poder crear tu cuenta.</p>' +
      '</div>' +
    '</section>' +
    '<section class="sc f crear">' +
      '<div class="hd"><button class="bk" data-a="volver" aria-label="Volver">‹</button>' + L() + '</div>' +
      '<p class="ttl">Tu cuenta</p>' +
      '<form novalidate>' +
        '<div class="seg" role="tablist"><button type="button" class="on" data-a="crear">Crear cuenta</button><button type="button" data-a="entrar">Iniciar sesión</button></div>' +
        '<div class="soloc"><label for="bv-n">Nombre de aventurero</label><input id="bv-n" autocomplete="nickname" maxlength="40" placeholder="Cómo quieres que te llamemos"></div>' +
        '<label for="bv-e">Email</label><input id="bv-e" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="tu@email.com">' +
        '<label for="bv-p">Contraseña</label><div class="in"><input id="bv-p" type="password" autocomplete="new-password" placeholder="••••••••"><button type="button" class="eye" data-a="ojo" aria-label="Mostrar contraseña">👁</button></div>' +
        '<p class="nt soloc">Mínimo 6 caracteres.</p>' +
        '<button type="submit" class="btn bp" data-a="enviar"><span class="soloc">Crear cuenta</span><span class="soloe">Entrar</span></button>' +
        '<button type="button" class="lk soloe" data-a="olvide">Olvidé mi contraseña</button>' +
        '<div class="err" data-e="f" role="alert"></div>' +
      '</form>' +
      '<button class="lk" data-a="invitado">Volver y <b>entrar como invitado</b></button>' +
    '</section>';


  // Música de la carátula: generada en el momento con Web Audio (sin archivos ni derechos).
  // Tambores de guerra, un tañido de campana, un drone grave y un coro oscuro en re menor.
  var K_SON = 'grimorio-intro-sonido', musicaActual = null;
  function musica() {
    var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    var ac; try { ac = new C(); } catch (_) { return null; }
    var t0 = ac.currentTime + 0.08;
    var master = ac.createGain(); master.gain.value = 0.0001; master.connect(ac.destination);
    master.gain.exponentialRampToValueAtTime(0.9, t0 + 0.6);
    // reverberación de cripta
    var rev = ac.createConvolver(), len = ac.sampleRate * 3.2, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    rev.buffer = ir; var rg = ac.createGain(); rg.gain.value = 0.55; rev.connect(rg); rg.connect(master);
    function salida(g, mojado) { g.connect(master); if (mojado) { var w = ac.createGain(); w.gain.value = mojado; g.connect(w); w.connect(rev); } }
    var ruido = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), rd = ruido.getChannelData(0);
    for (var j = 0; j < rd.length; j++) rd[j] = Math.random() * 2 - 1;
    function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
    // drone grave (re)
    [38, 45, 26].forEach(function (n, k) {
      var o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = k * 7 - 7;
      f.type = 'lowpass'; f.frequency.setValueAtTime(90, t0); f.frequency.linearRampToValueAtTime(420, t0 + 5); f.Q.value = 6;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(k === 2 ? 0.16 : 0.09, t0 + 2.5);
      o.connect(f); f.connect(g); salida(g, 0.4); o.start(t0); o.stop(t0 + 12);
    });
    // tambor de guerra
    function tambor(t, v) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.45);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      o.connect(g); salida(g, 0.5); o.start(t); o.stop(t + 1.5);
      var n = ac.createBufferSource(), nf = ac.createBiquadFilter(), ng = ac.createGain();
      n.buffer = ruido; nf.type = 'lowpass'; nf.frequency.value = 900;
      ng.gain.setValueAtTime(v * 0.5, t); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      n.connect(nf); nf.connect(ng); salida(ng, 0.6); n.start(t); n.stop(t + 0.3);
    }
    [[0.15, 1], [1.55, 0.8], [1.85, 0.45], [2.95, 1], [3.9, 0.55], [4.1, 0.7], [4.3, 1]].forEach(function (x) { tambor(t0 + x[0], x[1]); });
    // campana lejana
    function campana(t, n, v) {
      [1, 2.76, 5.4, 8.93].forEach(function (r, k) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = hz(n) * r;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v / (k + 1.5), t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5 / (k + 1));
        o.connect(g); salida(g, 0.9); o.start(t); o.stop(t + 5);
      });
    }
    campana(t0 + 0.15, 50, 0.22); campana(t0 + 2.95, 49, 0.18);
    // coro oscuro: re menor -> si bemol -> la (suspenso)
    function coro(t, dur, notas, v) {
      notas.forEach(function (n) {
        [-9, 0, 9].forEach(function (dt) {
          var o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
          o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = dt;
          f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 1.4;
          g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dur * 0.45); g.gain.linearRampToValueAtTime(0.0001, t + dur);
          o.connect(f); f.connect(g); salida(g, 0.8); o.start(t); o.stop(t + dur + 0.1);
        });
      });
    }
    coro(t0 + 0.5, 3.0, [50, 53, 57], 0.022);
    coro(t0 + 3.0, 2.6, [46, 50, 53], 0.024);
    coro(t0 + 5.0, 5.0, [45, 49, 52, 57], 0.026);
    try { if (ac.state === 'suspended') ac.resume(); } catch (_) {}
    var fin = setTimeout(function () { parar(); }, 11000);
    function parar(rapido) {
      clearTimeout(fin);
      var t = ac.currentTime, r = rapido ? 0.4 : 1.8;
      try { master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.exponentialRampToValueAtTime(0.0001, t + r); } catch (_) {}
      setTimeout(function () { try { ac.close(); } catch (_) {} }, r * 1000 + 200);
    }
    return { ac: ac, parar: parar };
  }
  function iniciarMusica() {
    if (ls(K_SON) === 'no' || musicaActual) return;
    musicaActual = musica();
    if (!musicaActual) return;
    // Si el sistema no deja sonar sin tocar la pantalla, arranca con el primer toque.
    var ac = musicaActual.ac;
    if (ac.state !== 'running') {
      var reintento = function () { try { ac.resume(); } catch (_) {} };
      document.addEventListener('touchstart', reintento, { once: true, capture: true });
      document.addEventListener('click', reintento, { once: true, capture: true });
    }
  }
  function pararMusica(rapido) { if (musicaActual) { musicaActual.parar(rapido); musicaActual = null; } }

  var bv, st, ocupado = false, desdeApp = false;
  function $(q) { return bv.querySelector(q); }

  function montar() {
    if (bv) return;
    st = document.createElement('style'); st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
    bv = document.createElement('div'); bv.id = 'bv'; bv.innerHTML = html;
    document.documentElement.appendChild(bv);
    bv.addEventListener('click', clic);
    $('form').addEventListener('submit', function (e) { e.preventDefault(); enviar(); });
  }
  function ver(v) {
    montar(); bv.classList.remove('out'); bv.setAttribute('data-v', v); bv.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }
  function cerrar() {
    desdeApp = false; pararMusica();
    if (!bv) return;
    bv.classList.add('out');
    document.documentElement.style.overflow = '';
    setTimeout(function () { if (bv && bv.classList.contains('out')) { bv.remove(); st.remove(); bv = null; } }, 500);
  }
  function iconoSonido() {
    var b = bv && bv.querySelector('.son'); if (!b) return;
    var no = ls(K_SON) === 'no';
    b.setAttribute('aria-label', no ? 'Activar la música' : 'Silenciar la música');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/>' +
      (no ? '<path d="m22 9-6 6M16 9l6 6"/>' : '<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>') + '</svg>';
  }
  function error(cual, txt, ok) { var e = $('[data-e=' + cual + ']'); if (e) { e.textContent = txt || ''; e.classList.toggle('ok', !!ok); } }
  function modo(m) {
    var f = $('.f'); f.classList.toggle('crear', m === 'crear'); f.classList.toggle('entrar', m === 'entrar');
    var b = f.querySelectorAll('.seg button'); b[0].classList.toggle('on', m === 'crear'); b[1].classList.toggle('on', m === 'entrar');
    $('#bv-p').setAttribute('autocomplete', m === 'crear' ? 'new-password' : 'current-password');
    error('f', '');
  }
  function abrirForm(m) {
    ver('f'); modo(m);
    try { history.pushState({ bv: 'f' }, ''); } catch (_) {}
  }
  function cargando(btn, si) {
    ocupado = si;
    if (si) { btn.disabled = true; btn.dataset.txt = btn.innerHTML; btn.innerHTML = '<span class="spin"></span>'; }
    else if (btn.dataset.txt) { btn.disabled = false; btn.innerHTML = btn.dataset.txt; }
  }
  function listo() { ls(K_INV, null); ss(K_VISTO, '1'); location.reload(); }

  function mensaje(err) {
    var s = ((err && err.code) || '') + ' ' + ((err && err.message) || String(err));
    if (/cancel/i.test(s)) return '';
    if (/email-already-in-use|already in use/i.test(s)) return 'Ese email ya tiene una cuenta. Toca "Iniciar sesión".';
    if (/invalid-email|badly formatted/i.test(s)) return 'Ese email no parece válido.';
    if (/weak-password|at least 6/i.test(s)) return 'La contraseña tiene que tener al menos 6 caracteres.';
    if (/wrong-password|invalid-credential|user-not-found|no user record|password is invalid|incorrect|malformed or has expired/i.test(s)) return 'El email o la contraseña no coinciden.';
    if (/too-many|blocked all requests/i.test(s)) return 'Demasiados intentos. Espera unos minutos y prueba de nuevo.';
    if (/network|unreachable|timeout/i.test(s)) return 'No hay conexión a internet. Prueba de nuevo o entra como invitado.';
    if (/operation-not-allowed|not enabled|disabled for this project/i.test(s)) return 'El registro con email todavía no está activado. Usa Google o entra como invitado.';
    if (/no credentials|no.*account/i.test(s)) return 'No encontramos cuentas de Google en este celular.';
    return 'No se pudo completar: ' + ((err && err.message) || String(err));
  }

  function enviar() {
    if (ocupado) return;
    var crear = $('.f').classList.contains('crear');
    var nombre = $('#bv-n').value.trim(), email = $('#bv-e').value.trim(), pass = $('#bv-p').value;
    if (!/^\S+@\S+\.\S+$/.test(email)) { error('f', 'Escribe tu email.'); $('#bv-e').focus(); return; }
    if (pass.length < 6) { error('f', crear ? 'La contraseña tiene que tener al menos 6 caracteres.' : 'Escribe tu contraseña.'); $('#bv-p').focus(); return; }
    error('f', '');
    var btn = $('[data-a=enviar]'); cargando(btn, true);
    var p = crear
      ? Auth.createUserWithEmailAndPassword({ email: email, password: pass }).then(function () {
          return nombre ? Auth.updateProfile({ displayName: nombre }).catch(function () {}) : null;
        })
      : Auth.signInWithEmailAndPassword({ email: email, password: pass });
    p.then(listo).catch(function (e) { cargando(btn, false); error('f', mensaje(e)); });
  }

  function clic(e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.getAttribute('data-a');
    if (a === 'google') {
      if (ocupado) return; error('w', ''); cargando(b, true);
      Auth.signInWithGoogle().then(listo).catch(function (err) { cargando(b, false); error('w', mensaje(err)); });
    } else if (a === 'crear' || a === 'entrar') {
      if ($('.f') && bv.getAttribute('data-v') === 'f') modo(a); else abrirForm(a);
    } else if (a === 'invitado') {
      ss(K_INV, '1'); cerrar();
    } else if (a === 'volver') {
      if (history.state && history.state.bv === 'f') history.back(); else if (desdeApp) cerrar(); else ver('w');
    } else if (a === 'sonido') {
      e.stopPropagation();
      if (ls(K_SON) === 'no') { ls(K_SON, null); iniciarMusica(); } else { ls(K_SON, 'no'); pararMusica(true); }
      iconoSonido();
    } else if (a === 'ojo') {
      var i = $('#bv-p'); i.type = i.type === 'password' ? 'text' : 'password';
    } else if (a === 'olvide') {
      var email = $('#bv-e').value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) { error('f', 'Escribe tu email arriba y vuelve a tocar "Olvidé mi contraseña".'); $('#bv-e').focus(); return; }
      Auth.sendPasswordResetEmail({ email: email })
        .then(function () { error('f', 'Listo: te enviamos un email para cambiar la contraseña.', true); })
        .catch(function (err) { error('f', mensaje(err)); });
    }
  }
  window.addEventListener('popstate', function () {
    if (!bv || bv.getAttribute('data-v') !== 'f') return;
    if (desdeApp) cerrar(); else ver('w');
  });

  // Inicio: la carátula aparece cada vez que se abre la app (salvo al recargar justo
  // después de iniciar sesión). Dura unos segundos o hasta que se la toca.
  var conCaratula = !ss(K_VISTO);
  try { sessionStorage.removeItem(K_VISTO); } catch (_) {}
  if (conCaratula) { ver('s'); iconoSonido(); iniciarMusica(); }
  var espera = new Promise(function (r) {
    if (!conCaratula) return r();
    setTimeout(r, 4800);
    bv.querySelector('.s').addEventListener('click', function (e) { if (!e.target.closest('.son')) r(); });
  });
  var usuario = Promise.race([
    Auth.getCurrentUser().then(function (r) { return r && r.user; }).catch(function () { return null; }),
    new Promise(function (r) { setTimeout(function () { r(null); }, 5000); })
  ]);
  usuario.then(function (u) {
    if (!u || !bv) return;
    var n = u.displayName || (u.email ? u.email.split('@')[0] : '');
    var h = bv.querySelector('.hola'); if (h) h.textContent = 'Hola de nuevo' + (n ? ', ' + n : '') + '. Toca para entrar.';
  });
  Promise.all([usuario, espera]).then(function (r) {
    if (r[0] || ss(K_INV)) cerrar(); else ver('w');
  });

  // Tarjeta de cuenta de la pantalla Héroes: sin cuenta no se muestra (la bienvenida ya
  // ofrece registrarse); con cuenta se agrega "Cerrar sesión".
  function tarjeta() {
    var el = document.getElementById('acct'); if (!el || el.querySelector('.bv-acct')) return;
    if (el.querySelector('.gbtn') || el.classList.contains('wait') || el.classList.contains('off')) return;
    var box = document.createElement('div'); box.className = 'bv-acct';
    box.innerHTML = '<button type="button" data-bv="salir">Cerrar sesión</button>';
    (el.querySelector('.ai') || el).appendChild(box);
  }
  var st2 = document.createElement('style'); st2.textContent = cssTarjeta;
  (document.head || document.documentElement).appendChild(st2);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-bv]'); if (!b) return;
    if (b.dataset.bv === 'email') { desdeApp = true; abrirForm('crear'); }
    else if (b.dataset.bv === 'salir') { b.disabled = true; Auth.signOut().catch(function () {}).then(function () { ls(K_INV, null); location.reload(); }); }
  });
  new MutationObserver(tarjeta).observe(document.documentElement, { childList: true, subtree: true });
})();
