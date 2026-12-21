// Descarga directa del APK tras aceptar las condiciones.
// El botón está desactivado hasta marcar las dos casillas. Al pulsarlo se
// pregunta a la API pública de GitHub cuál es el APK de la última versión
// y se descarga directamente, sin pasar por la página de GitHub. Si la API
// falla (sin red, límite de peticiones), se abre la página de versiones.
(function () {
  var form = document.getElementById('descarga');
  if (!form) return;
  var boton = form.querySelector('button');
  var casillas = form.querySelectorAll('input[type=checkbox]');
  var estado = form.querySelector('.estado');
  var repo = 'JuanmaOrdPer/recomendador-peliculas-web';
  var paginaVersiones = 'https://github.com/' + repo + '/releases/latest';

  function actualizar() {
    var todas = Array.prototype.every.call(casillas, function (c) { return c.checked; });
    boton.disabled = !todas;
  }
  Array.prototype.forEach.call(casillas, function (c) { c.addEventListener('change', actualizar); });
  actualizar();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (boton.disabled) return;
    boton.disabled = true;
    estado.textContent = form.dataset.preparando;
    fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (v) {
        var apk = (v.assets || []).filter(function (a) { return /\.apk$/.test(a.name); })[0];
        if (!apk) throw new Error('sin apk');
        estado.textContent = form.dataset.empieza.replace('{nombre}', apk.name);
        var ayuda = form.querySelector('.ayuda');
        if (ayuda) ayuda.hidden = false;
        window.location.href = apk.browser_download_url;
      })
      .catch(function () {
        estado.textContent = form.dataset.fallo;
        window.location.href = paginaVersiones;
      })
      .finally(function () { setTimeout(actualizar, 3000); });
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
