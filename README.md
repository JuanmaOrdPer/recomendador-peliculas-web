# Recomendador de películas y series: web pública

Web pública de la app Android **Recomendador de películas y series**: <https://juanmaordper.github.io/recomendador-peliculas-web/>. El código de la app está en un repositorio privado.

| Página | Para qué |
|---|---|
| [`index.html`](index.html) / [`en/`](en/index.html) | Presentación, descarga de la APK (tras aceptar condiciones y edad mínima) y botones para compartir |
| [`condiciones.html`](condiciones.html) / [`en/terms.html`](en/terms.html) | Condiciones de uso (manda la versión en español) |
| [`privacidad.html`](privacidad.html) / [`en/privacy.html`](en/privacy.html) | Política de privacidad (manda la versión en español) |
| [`borrar-cuenta.html`](borrar-cuenta.html) / [`en/delete-account.html`](en/delete-account.html) | Cómo borrar la cuenta y los datos |
| [`descarga.js`](descarga.js) | Botón de descarga (se activa al marcar las casillas) y botón de compartir del móvil |
| [`img/compartir.jpg`](img/compartir.jpg) | Imagen de la vista previa al compartir el enlace (WhatsApp, etc.), 1200×630 |

## Cómo se publica

Settings → Pages → Source: **GitHub Actions**. Lo publica el flujo **Publicar la web** (`.github/workflows/pages.yml`):

- Se ejecuta con cada cambio en `main` y con cada versión nueva de la APK (la Release `apk-N` la crea "Generar APK" del repositorio de la app). Como Pages solo publica desde `main`, una Release relanza el flujo en `main`.
- Copia la web y añade el APK de la última Release en `descargas/recomendador.apk`, con `descargas/version.json` (versión, tamaño y SHA-256). **El APK no se guarda en git**: solo va en lo publicado.
- El botón "Descargar" es un enlace normal a ese APK, en el mismo dominio que la web. Si faltara, usa el de la Release de GitHub como plan B.
- También se puede lanzar a mano: Actions → Publicar la web → Run workflow.

Es HTML estático sin compilación: no carga fuentes, analítica ni rastreadores de terceros. La única llamada externa es a la API pública de GitHub, y solo en el plan B de la descarga.

## Al cambiar las condiciones o la política

1. Edita **las dos versiones** (es y en) y cambia la fecha de "Última actualización".
2. Si cambian las condiciones de uso, sube también `currentTermsVersion` en la app (`lib/core/terms/terms.dart`) a esa fecha y genera una APK: todos tendrán que aceptarlas de nuevo.

## Al cambiar la imagen para compartir

Sustituye `img/compartir.jpg` (1200×630, JPEG de menos de 300 KB). WhatsApp guarda las vistas previas en caché: puede tardar en verse la nueva.
