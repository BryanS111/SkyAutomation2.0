# Sky Automation

Sitio web corporativo para una empresa de automatización industrial, electricidad, redes y venta de componentes industriales.

## Estructura

- `index.html`: página principal.
- `catalogo.html`: catálogo público de productos.
- `proyectos.html`: portafolio de proyectos entregados.
- `servicios.html`: servicios de la empresa.
- `sobre-nosotros.html`: información institucional.
- `contacto.html`: formulario y medios de contacto.
- `css/styles.css`: base global del sitio.
- `css/pages/`: estilos específicos por página.
- `css/pages/index.css`: estilos específicos de la página principal.
- `js/site-common.js`: loader de transición, menú móvil y navegación interna con scroll suave.
- `js/main.js`: lógica del catálogo, modales, carrito y utilidades compartidas del catálogo.
- `js/projects.js`: carga y renderizado del portafolio de proyectos.
- `js/email.js`: envío del formulario de contacto.

## Criterio de arquitectura

- La prioridad es conservar exactamente el comportamiento y la apariencia actual.
- Los estilos globales viven en `css/styles.css`.
- Los estilos que solo aplican a una página se agrupan en `css/pages/`.
- Los atributos `id` y `class` usados por JavaScript no deben cambiarse sin revisar antes su uso en `js/main.js` y `js/projects.js`.

## Mantenimiento

- Si una regla afecta a varias páginas, va en `css/styles.css`.
- Si una regla solo existe para una interfaz concreta, va en `css/pages/<pagina>.css`.
- El `index.html` también usa `css/pages/index.css` para su capa visual propia.
- Antes de borrar una clase o un bloque de estilos, verificar:
  - si aparece en el HTML,
  - si aparece en JavaScript,
  - si sigue siendo necesaria para el responsive.

## Dependencias externas

- Google Fonts
- Font Awesome
- Firebase
- Cloudinary
- EmailJS

## Notas

- El sitio no usa framework ni bundler.
- La mejora de rendimiento esperada aquí es principalmente por limpieza, menos redundancia y mejor cacheabilidad de estilos, no por una ganancia drástica de velocidad.
