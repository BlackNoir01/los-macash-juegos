# Los Macash Juegos
[Portal público](https://blacknoir01.github.io/los-macash-juegos/)

GitHub Pages publica el portal desde la raíz de `main`. Cada juego se publica por separado y puede actualizarse sin volver a desplegar el portal.

## Instalar y jugar

Abre el portal por HTTPS. En Android, elige **Instalar aplicación** o **Añadir a la pantalla de inicio** en el menú del navegador. En iPhone, usa **Compartir → Añadir a pantalla de inicio** en Safari y activa **Abrir como app web** si aparece la opción.

Instala solo Juegos Macash. Al tocar una caja, el portal carga el juego en un `iframe` dentro de la misma ventana. **← Inicio** cierra el juego y vuelve a la biblioteca. Si el juego está en pantalla completa, sal de ese modo para ver el botón.

Después de una primera carga con conexión, la biblioteca queda guardada en el dispositivo. La disponibilidad sin conexión de cada juego depende de ese juego. El servicio de caché del portal solo cubre su propia carpeta.

## Añadir un juego

1. Publica el juego en su propia ruta de GitHub Pages y comprueba que admite abrirse en un `iframe`.
2. En `index.html`, duplica un enlace de `main` y cambia su `id` único, `href`, `aria-label`, ilustración, título y descripción. El orden de los enlaces determina el de las cajas.
3. Personaliza sus colores en `shelf.css`. Si quieres mostrar su versión, añade la fuente y el patrón a `sources` en `versions.js`.

En móvil, las primeras cuatro cajas ocupan dos filas en vertical o una en horizontal. Las siguientes repisas aparecen al deslizar hacia abajo.

## Actualizaciones

Al publicar cambios del portal, usa la misma versión nueva en `sw.js` y en el parámetro `v` de `shelf.css`, `portal.js` y `versions.js` en `index.html`. Es independiente de la versión visible del pie. La biblioteca comprueba esa edición cada minuto y al recuperar la visibilidad. La recarga automática se suspende mientras hay un juego abierto.

Las versiones de los juegos se consultan en la rama `main` de cada repositorio. Pulso usa el encabezado de `README.md`, Charadas el título de `docs/index.html` e Impostor el de `index.html`.
