# Lista de control de lanzamiento — Vértice Digital

Estado de esta entrega. **Preparado en código** no significa que Google haya indexado el sitio ni que una cuenta externa esté conectada.

| N.º | Elemento | Estado | Qué falta o cómo comprobarlo |
|---:|---|---|---|
| 1 | Aviso legal | Pendiente de revisión | Añadir datos del responsable y revisar con un adulto/asesor antes de operar comercialmente. |
| 2 | Política de privacidad | Plantilla incluida | Revisar y adaptar antes de activar formularios, analítica, anuncios o mensajería. |
| 3 | Aviso de cookies | Plantilla incluida | Revisar si se incorporan cookies o herramientas de terceros; configurar consentimiento cuando corresponda. |
| 4 | HTTPS | Depende de Netlify | Activar/verificar HTTPS y Force HTTPS en el panel del sitio después de publicarlo. |
| 5 | Meta títulos y descripciones | Incluidos | Revisar cada artículo y evitar títulos duplicados. |
| 6 | Datos estructurados | Básicos incluidos | Validar con Rich Results Test; no se garantiza un resultado enriquecido. |
| 7 | Sitemap y robots.txt | Incluidos | Cambiar el dominio de ejemplo y enviar el sitemap en Search Console. |
| 8 | Ficha de Google | No configurada | Solo crearla si existe una organización/negocio real que cumpla las reglas de Google. |
| 9 | Favicon | Incluido | Comprobar en navegador después del despliegue. |
| 10 | Texto alternativo | Incluido en imágenes principales | Revisar que describa la imagen real y no repita palabras clave. |
| 11 | Imágenes comprimidas | Parcial | Se usan imágenes externas optimizadas de Unsplash; conviene alojar/optimizar imágenes propias después. |
| 12 | Velocidad | Pendiente de medición | Ejecutar PageSpeed Insights y corregir los problemas reales detectados. |
| 13 | Contraste de colores | Pendiente de auditoría | Revisar WCAG con herramientas de accesibilidad. |
| 14 | Diseño móvil | Maquetación responsive incluida | Probar en varios tamaños y teléfonos reales. |
| 15 | Página 404 | Incluida | Probar una URL inexistente en Netlify. |
| 16 | Enlaces rotos | Pendiente de rastreo externo | Ejecutar un crawler tras publicar; los enlaces de fuentes deben revisarse periódicamente. |
| 17 | Formularios anti-spam | No aplica todavía | No hay formulario público de contacto/newsletter activo. Si se añade, incluir validación y protección anti-spam. |
| 18 | Botón WhatsApp | No conectado | Añadir solo cuando exista número de atención autorizado y se decida usarlo. |
| 19 | Analítica | No instalada | Crear propiedad y consentimiento/configuración adecuados antes de insertar el identificador real. |

## Antes de publicar

1. Reemplazar `TU-SITIO.netlify.app` en `index.html`, `articulos/*.html`, `robots.txt` y `sitemap.xml` por el subdominio real de Netlify.
2. Verificar HTTPS en Netlify.
3. Probar los enlaces internos, páginas individuales, búsqueda y versión móvil.
4. Enviar `https://TU-SITIO.netlify.app/sitemap.xml` a Google Search Console después de verificar la propiedad.
5. No afirmar que hay analítica, ficha de Google o WhatsApp activo hasta configurarlos y probarlos.
