# Conectar Vértice AI con Ollama

Vértice AI ofrece dos funciones distintas:

1. **Biblioteca:** busca artículos que vienen incluidos en este sitio. Funciona sin instalar nada.
2. **Chat local:** envía la pregunta al Ollama que se ejecuta en el mismo computador que abre la página. No es una búsqueda web en vivo.

## Instalar y probar

1. Instala Ollama desde https://ollama.com/download.
2. Abre una terminal y descarga un modelo pequeño para empezar:

   ```bash
   ollama pull qwen2.5:1.5b
   ```

3. Comprueba que Ollama esté ejecutándose. Su API local normalmente responde en `http://localhost:11434`.
4. Abre `vertice-ai.html` desde un servidor local o desde el dominio publicado.
5. En el panel de Vértice AI deja `qwen2.5:1.5b` como modelo y pulsa **Comprobar conexión**.

## Permitir el dominio de Vértice

El navegador bloquea algunas solicitudes entre orígenes. Ollama debe permitir el origen exacto del sitio. En Windows se puede configurar la variable `OLLAMA_ORIGINS` con el dominio real y, si se prueba localmente, el origen local que se esté usando. Ejemplo (cambia el dominio por el tuyo):

```powershell
setx OLLAMA_ORIGINS "https://TU-SITIO.netlify.app,http://localhost:8888"
```

Cierra completamente Ollama y vuelve a abrirlo para que lea la variable. Comprueba el origen local exacto que utiliza tu servidor de desarrollo. No abras el puerto 11434 al público ni configures `OLLAMA_HOST=0.0.0.0` en un equipo doméstico sin una arquitectura segura.

## Límites importantes

- Si el visitante abre Vértice AI en otro computador, `localhost` apunta a ese otro computador, no al tuyo. Por tanto, cada visitante necesitaría su propio Ollama o habría que desplegar un servidor remoto protegido.
- El modelo no obtiene noticias ni requisitos recientes por sí solo. Para buscar en internet hace falta una herramienta de búsqueda independiente, y el backend debe enviarle al modelo los resultados con sus enlaces.
- Un modelo pequeño puede equivocarse y responder lentamente. La velocidad depende de RAM, CPU, GPU y modelo. En equipos con 8 GB de RAM conviene comenzar con un modelo pequeño y cerrar aplicaciones pesadas.
- No se deben enviar contraseñas, documentos privados ni información personal sensible al modelo.

Documentación oficial:
- https://docs.ollama.com/
- https://docs.ollama.com/api
