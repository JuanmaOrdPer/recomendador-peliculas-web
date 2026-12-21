# Recomendador de películas y series: web pública

Web pública de la app Android **Recomendador de películas y series**. El código de la app está en un repositorio privado. Esta web contiene:

| Página | Para qué |
|---|---|
| [`index.html`](index.html) / [`en/`](en/index.html) | Presentación y descarga de la APK |
| [`privacidad.html`](privacidad.html) / [`en/privacy.html`](en/privacy.html) | Política de privacidad (manda la versión en español) |
| [`borrar-cuenta.html`](borrar-cuenta.html) / [`en/delete-account.html`](en/delete-account.html) | Cómo borrar la cuenta y los datos |

Las versiones de la APK se publican como **Releases** de este repositorio. El botón "Descargar" apunta siempre a la última.

## Publicar la web

Se sirve con GitHub Pages: Settings → Pages → *Deploy from a branch* → `main` / `(root)`.

Es HTML estático sin compilación ni dependencias externas: no carga scripts, fuentes ni rastreadores de terceros. `.nojekyll` evita que GitHub lo procese.

## Al cambiar la política

1. Edita **las dos versiones** (es y en) y cambia la fecha de "Última actualización".
2. Si el cambio es importante, avísalo también en la app.
