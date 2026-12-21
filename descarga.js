// Descarga directa del APK tras aceptar las condiciones.
// El botón (un enlace normal a descargas/recomendador.apk, en esta misma
// web) está desactivado hasta marcar las dos casillas. Ese APK lo pone el
// flujo "Publicar la web" con cada versión. Si aún no está, se usa el de la
// última versión de GitHub (plan B).
(function () {
  var form = document.getElementById('descarga');
  if (!form) return;
  var enlace = form.querySelector('a.descargar');
  var casillas = form.querySelectorAll('input[type=checkbox]');
  var estado = form.querySelector('.estado');
  var ayuda = form.querySelector('.ayuda');
  var version = form.querySelector('.version');
  var base = form.dataset.base || '';
  var repo = 'JuanmaOrdPer/recomendador-peliculas-web';
  var paginaVersiones = 'https://github.com/' + repo + '/releases/latest';
  // Si la web aún no lleva el APK (descargas/), se usa GitHub como antes.
  var local = null;

  function aceptado() {
    return Array.prototype.every.call(casillas, function (c) { return c.checked; });
  }
  function actualizar() {
    enlace.setAttribute('aria-disabled', aceptado() ? 'false' : 'true');
  }
  Array.prototype.forEach.call(casillas, function (c) { c.addEventListener('change', actualizar); });
  actualizar();

  fetch(base + 'descargas/version.json', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (v) {
      local = true;
      var mb = (v.size / 1048576).toFixed(1).replace('.', document.documentElement.lang === 'es' ? ',' : '.');
      version.textContent = version.dataset.plantilla.replace('{v}', v.version).replace('{mb}', mb);
      version.hidden = false;
    })
    .catch(function () { local = false; });

  form.addEventListener('submit', function (e) { e.preventDefault(); });
  enlace.addEventListener('click', function (e) {
    if (!aceptado()) { e.preventDefault(); return; }
    if (ayuda) ayuda.hidden = false;
    if (local !== false) return; // enlace normal al APK de esta misma web
    // Plan B: el APK de la última versión en GitHub.
    e.preventDefault();
    estado.textContent = form.dataset.preparando;
    fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (v) {
        var apk = (v.assets || []).filter(function (a) { return /\.apk$/.test(a.name); })[0];
        if (!apk) throw new Error('sin apk');
        estado.textContent = form.dataset.empieza.replace('{nombre}', apk.name);
        window.location.href = apk.browser_download_url;
      })
      .catch(function () {
        estado.textContent = form.dataset.fallo;
        window.location.href = paginaVersiones;
      });
  });
})();

// Compartir: el menú del móvil (WhatsApp, Telegram…) si el navegador lo
// tiene; si no, solo queda el enlace directo a WhatsApp.
(function () {
  var p = document.querySelector('.compartir');
  if (!p || !navigator.share) return;
  var b = p.querySelector('button');
  b.hidden = false;
  b.addEventListener('click', function () {
    navigator.share({ title: p.dataset.titulo, text: p.dataset.texto, url: p.dataset.url })
      .catch(function () {});
  });
})();
