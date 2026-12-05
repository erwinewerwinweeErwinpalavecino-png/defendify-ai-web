# Defendify AI en Cloudflare Pages

La salida local está en `cloudflare-pages/dist/`. Su `index.html` es la portada en `/`. Desde la raíz del repositorio, `node cloudflare-pages/prepare.mjs` genera esa carpeta a partir de la copia aprobada en `public/prior-defendify/`. También se puede pasar la ruta a esa copia como argumento. La salida local y la copia de PRIOR quedan fuera de este PR público mientras se verifica su licencia.

## Configuración para una publicación posterior

- Raíz del proyecto Pages: `cloudflare-pages`.
- Comando de preparación: `node prepare.mjs`, con la copia aprobada disponible.
- Directorio de salida: `dist`. Pages toma la función de `functions/api/contact.js` desde la raíz del proyecto. Una subida estática de solo `dist` no incluye la función.
- Variables del servidor: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` y `CONTACT_TO_EMAIL`. Configurar un remitente existente y verificado, y comprobar la entrega real. La función devuelve 503 si falta configuración, y solo confirma el envío cuando Resend devuelve un identificador.
- Antes de abrir el formulario a tráfico público, configurar una regla de limitación en `/api/contact` y comprobar su disponibilidad en el plan seleccionado. El frontend conserva el contrato del formulario aprobado.

La preparación configura el canonical y el sitemap para `https://defendify.erwinpalavecino.com/`. La vista de desarrollo original conserva `noindex`. No se cambió DNS ni se inició un despliegue.

## Licencias y archivos audiovisuales

| Material | Evidencia y estado |
| --- | --- |
| PRIOR, HTML, CSS y JavaScript | El HTML de origen declara MIT en sus datos estructurados. El repositorio y el ZIP no incluyen un archivo de licencia con el aviso correspondiente. Confirmar el permiso y obtener el aviso aplicable antes de distribuir la adaptación. |
| Fotogramas JPG de PRIOR | El repositorio incluye dos secuencias en variantes móvil y escritorio, pero no identifica sus fuentes ni la licencia audiovisual. Obtener autorización para uso comercial y redistribución de los 630 JPG, o identificar su procedencia y condiciones. |
| Tres videos de Pexels | Se preservan las URLs del diseño aprobado. La licencia general de Pexels permite uso comercial, con restricciones. Falta confirmar las fichas concretas y sus derechos aplicables antes de publicar. No se incluyen copias de los MP4 en `dist`. |

Los JPG optimizados que ya incluye PRIOR se conservan exactamente. El mayor pesa 130.827 bytes. El preparador valida las dos secuencias por variante y rechaza cualquier archivo local mayor de 25 MiB. El límite de Pages aplica a archivos subidos, no a los MP4 externos de Pexels.

- [Repositorio original](https://github.com/RelaxKartikey/prior-gsap-animation-portfolio-website-template)
- [Licencia general de Pexels](https://www.pexels.com/license/)
- [Límites de Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/get-started/)
