# Vértice Digital — portal ampliado

Incluye portada editorial, artículos con páginas individuales (`articulo.html?id=...`), biblioteca con búsqueda y filtros, y el Asistente Vértice PC (`asistente.html`).

## Publicar en GitHub + Netlify
1. Descomprime el ZIP.
2. En GitHub abre el repositorio `vertice-digital` → **Add file → Upload files**.
3. Sube los archivos y carpetas de esta entrega a la raíz y reemplaza los anteriores.
4. Pulsa **Commit changes**. Netlify publicará automáticamente al detectar el commit.
5. Sustituye `TU-SITIO.netlify.app` en `index.html`, `robots.txt` y `sitemap.xml` por tu URL real.
6. Sustituye `contacto@verticedigital.example` por un correo público que controles.

## Asistente PC
La herramienta ofrece recomendaciones locales basadas en las respuestas del visitante. No escanea el equipo ni es una IA generativa conectada a internet. Para integrar un modelo real, utiliza una función backend (por ejemplo Netlify Functions) y guarda la clave API como variable de entorno; nunca la pongas en `assistant.js` ni en archivos públicos.

## Imágenes y contenido
Las imágenes se cargan desde Unsplash y requieren internet. Los artículos son contenido inicial que debes revisar, ampliar y actualizar con fuentes fiables y experiencia propia. No se garantiza indexación ni aprobación para monetización.
