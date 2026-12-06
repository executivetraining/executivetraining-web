# executivetraining-web

Web oficial de Executive Training. Landing estática en HTML, CSS y JavaScript, con archivos en la raíz y sin instalación ni compilación.

## Vista previa local

Desde la raíz del clon, ejecuta `python -m http.server 8765 --bind 127.0.0.1` y abre [la vista previa local](http://127.0.0.1:8765/). Los recursos relativos funcionan también bajo `/executivetraining-web/` en GitHub Pages.

## Campañas y clics de descarga

Las campañas pueden dirigir a `https://executivetraining.es/?utm_source=instagram&utm_medium=social&utm_campaign=lanzamiento`. La página lee en memoria `utm_source`, `utm_medium`, `utm_campaign`, `utm_id`, `utm_content` y `utm_term`.

Al activar un enlace de descarga, la web emite el evento DOM `store_click`. `event.detail` contiene `store` (`app_store` o `google_play`), `placement` (`hero`, `download` o `footer`) y `campaign` con los UTM presentes. La página funciona con JavaScript deshabilitado. Los enlaces conservan las URLs oficiales de las tiendas.

La implementación prescinde de almacenamiento persistente, cookies y envíos de eventos. Los informes agregados requieren conectar un destino de medición autorizado. Los UTM de la landing sirven para asociar un clic a una campaña cuando se conecte ese destino. La atribución de instalaciones tiene su propia configuración en cada tienda.

## Publicación y dominio

1. Publicar en `main` y configurar **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root)**.
2. Comprobar la publicación en [la URL temporal de GitHub Pages](https://executivetraining.github.io/executivetraining-web/).
3. En los ajustes de Pages de la cuenta `executivetraining`, añadir `executivetraining.es` para verificar la propiedad. Crear en la zona DNS el TXT `_github-pages-challenge-executivetraining` con el valor que genere GitHub. Completar la verificación y conservar el TXT.
4. En **Settings → Pages → Custom domain** del repositorio, guardar `executivetraining.es`. GitHub creará `CNAME` en la raíz. El archivo `deploy/CNAME` contiene el valor preparado para ese paso. Su ubicación mantiene disponible la URL temporal durante la primera publicación. Una vez conectado el dominio, Pages puede redirigir la URL temporal al dominio oficial.
5. En **Hostinger → DNS → executivetraining.es → DNS/Nameservers → DNS records**, configurar los registros de la tabla. Usar TTL de `3600` segundos. Sustituir los registros web de aparcamiento o alojamiento anterior que entren en conflicto en `@` o `www`. Conservar los registros de correo y de verificación. Si el dominio devuelve `NXDOMAIN`, comprobar primero en hPanel el estado del dominio y los servidores de nombres asignados. Si usa servidores de otro proveedor, aplicar los cambios allí.
6. Esperar la validación del DNS y la emisión del certificado. Activar **Enforce HTTPS** en GitHub Pages y comprobar `https://executivetraining.es/`, `https://www.executivetraining.es/` y `https://executivetraining.es/assets/social.jpg`.

| Tipo | Nombre | Valor |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `executivetraining.github.io` |

Si se habilita IPv6, añadir los cuatro `AAAA` de GitHub Pages en `@` junto a los `A`. Los valores son `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` y `2606:50c0:8003::153`.

[Publicación desde rama](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Dominio personalizado y DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Verificación de dominio](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [Editor DNS de Hostinger](https://www.hostinger.com/support/how-to-use-hostingers-dns-zone-editor/)

## Recursos

- `index.html`, `styles.css` y `main.js` contienen la landing. `.nojekyll`, `robots.txt` y `sitemap.xml` completan el sitio estático.
- Las capturas son las imágenes oficiales 2, 3 y 4 de la ficha de la app, exportadas a WebP. `logo.png` es el icono publicado en Google Play, conservado byte por byte. Los iconos del navegador y la imagen Open Graph se derivan de ese material.
- Los distintivos de descarga proceden de Apple y Google. Manrope se sirve localmente con su licencia OFL en `assets/manrope-OFL.txt`.

[Ficha de App Store](https://apps.apple.com/es/app/executive-training/id6784723373) · [Ficha de Google Play](https://play.google.com/store/apps/details?id=app.rork.juicio_ejecutivo_business)
