# Los Macash Juegos
[Portal público](https://blacknoir01.github.io/los-macash-juegos/)

GitHub Pages publica el portal desde la raíz de `main`. Cada juego se publica por separado y puede actualizarse sin volver a desplegar el portal.

## Instalar y jugar

Abre el portal por HTTPS y toca el icono de descarga de la esquina superior izquierda. Según el navegador, aparecerá la opción de instalar la aplicación o una guía con los pasos para añadirla a la pantalla de inicio. El icono se oculta al abrir la PWA instalada.

Instala solo Juegos Macash. Al tocar una caja, el juego ocupa toda la ventana de la PWA sin barras ni botones del portal. Cada juego conserva sus propios controles y decide cuándo activar el modo de pantalla completa. Para volver a la biblioteca puedes usar Atrás si tu dispositivo lo permite.

Después de una primera carga con conexión, la biblioteca queda guardada en el dispositivo. La disponibilidad sin conexión de cada juego depende de ese juego. El servicio de caché del portal solo cubre su propia carpeta.

## Añadir un juego

1. Publica el juego en su propia ruta de GitHub Pages y comprueba que admite abrirse en un `iframe`.
2. En `index.html`, duplica un enlace de `main` y cambia su `id` único, `href`, `aria-label`, ilustración, título y descripción. El orden de los enlaces determina el de las cajas.
3. Personaliza sus colores en `shelf.css`. Si quieres mostrar su versión, añade la fuente y el patrón a `sources` en `versions.js`.

En móvil, las primeras cuatro cajas ocupan dos filas en vertical o una en horizontal. Las siguientes repisas aparecen al deslizar hacia abajo.

## Actualizaciones

Al publicar cambios del portal, usa la misma versión nueva en `sw.js` y en el parámetro `v` de `shelf.css`, `portal.js` y `versions.js` en `index.html`. Es independiente de la versión visible del pie. La biblioteca comprueba esa edición cada minuto y al recuperar la visibilidad. La recarga automática se suspende mientras hay un juego abierto.

Las versiones de los juegos se consultan en la rama `main` de cada repositorio. Pulso usa el encabezado de `README.md`, Charadas el título de `docs/index.html` e Impostor el de `index.html`.
