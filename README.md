# Vértice Digital 3.0 — portal editorial + Vértice AI

Esta entrega amplía el proyecto con una biblioteca tecnológica de 38 artículos, páginas individuales estáticas para SEO, enlaces de referencia en cada artículo, búsqueda local, una interfaz de Vértice AI con integración opcional a Ollama, páginas legales iniciales y documentación para una futura integración de WhatsApp.

## Contenido incluido

- `index.html`: portada editorial y biblioteca con búsqueda/filtros.
- `articles-data.js`: catálogo de 38 artículos y sus fuentes.
- `articulos/`: 38 páginas HTML individuales con título, descripción, canonical, Open Graph y enlaces de referencia.
- `vertice-ai.html`, `ai.css`, `ai.js`: buscador de biblioteca y chat opcional con Ollama local.
- `asistente.html`: herramienta de diagnóstico guiado del PC que ya existía; no escanea el computador.
- `aviso-legal.html`, `politica-privacidad.html`, `politica-cookies.html`: plantillas que deben revisarse antes de activar servicios adicionales.
- `404.html`, `robots.txt`, `sitemap.xml`, `netlify.toml` y favicon.
- `SEO-CHECKLIST.md`: estado real de los 19 puntos de la imagen de referencia.
- `OLLAMA-GUIDE.md`: instalación y conexión de Ollama.
- `WHATSAPP-PLAN.md`: arquitectura y pasos para una futura conexión oficial de WhatsApp.

## Publicar en GitHub + Netlify

1. Descomprime el ZIP.
2. En el repositorio GitHub abre **Add file → Upload files**.
3. Sube el contenido completo de esta carpeta, incluida la carpeta `articulos/`, y reemplaza los archivos anteriores.
4. Pulsa **Commit changes**. Netlify debería desplegar automáticamente el nuevo commit.
5. Reemplaza `TU-SITIO.netlify.app` por el subdominio real en `index.html`, `articulos/*.html`, `robots.txt` y `sitemap.xml`.
6. En Netlify verifica el certificado HTTPS y activa **Force HTTPS**.
7. Prueba la portada, una página de artículo, el buscador, Vértice AI, el Asistente PC, la página 404 y el diseño móvil.
8. Verifica tu dominio en Google Search Console y envía `/sitemap.xml`. La indexación depende de Google; no se garantiza que aparezca inmediatamente.

## Vértice AI y Ollama

La búsqueda de la biblioteca funciona en el navegador y no requiere instalar nada. El chat es opcional y llama al Ollama instalado en el mismo computador que abre la página, por medio de `http://localhost:11434`.

Para probarlo, sigue `OLLAMA-GUIDE.md`. Como ejemplo inicial se utiliza `qwen2.5:1.5b`. En equipos con recursos limitados las respuestas pueden ser lentas. La conexión local no permite que cualquier visitante use el Ollama de tu computador: `localhost` siempre se refiere al equipo del visitante.

**Esta versión no hace búsquedas web en vivo.** Para convertir Vértice AI en un investigador web, habrá que integrar una fuente de búsqueda y un backend con límites, validación y protección. Netlify Functions puede alojar endpoints y leer secretos desde variables de entorno; no se deben guardar claves en archivos públicos.

## WhatsApp

No se ha conectado un bot ni se ha registrado un número. Lee `WHATSAPP-PLAN.md`. La integración oficial requiere configurar Meta WhatsApp Business Platform, un webhook HTTPS y credenciales protegidas. No pegues tokens ni contraseñas en GitHub o en el chat. Una persona adulta responsable debe gestionar las cuentas y el número del proyecto.

## SEO y monetización

La lista `SEO-CHECKLIST.md` separa lo implementado de lo pendiente. No se ha instalado Google Analytics, no se ha creado una ficha de Google Business y no se ha configurado publicidad. Tampoco se garantiza aprobación para monetización: se necesitará contenido original y útil, cumplimiento de políticas, páginas legales revisadas y configuración real de los servicios.

Las imágenes de muestra se sirven desde Unsplash. Comprueba licencias, disponibilidad y rendimiento antes de usar el sitio comercialmente. Revisa periódicamente los artículos y sus fuentes, especialmente cuando hablen de versiones, precios, requisitos o noticias.
