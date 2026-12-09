# Plan para un bot oficial de WhatsApp de Vértice Digital

## Qué podrá hacer

- Responder preguntas frecuentes sobre el portal y sus artículos.
- Enviar enlaces a guías de Vértice Digital.
- Recibir solicitudes de ayuda y clasificarlas (por ejemplo, soporte web o consulta editorial).
- En una fase posterior, consultar un modelo Ollama alojado en un servidor protegido.

## Arquitectura recomendada

WhatsApp del visitante → WhatsApp Business Platform (Cloud API de Meta) → webhook HTTPS en un backend → lógica de Vértice → respuesta mediante Cloud API.

El backend debe validar las notificaciones, proteger tokens, evitar procesar dos veces el mismo mensaje y limitar frecuencia. No se debe poner el token de Meta ni el secreto de la aplicación en JavaScript público.

## Requisitos de configuración

1. Una persona adulta responsable del proyecto debe gestionar la cuenta de Meta, el negocio y el número autorizado.
2. Crear/configurar una aplicación en Meta for Developers y añadir WhatsApp.
3. Registrar un número que pueda utilizarse con WhatsApp Business Platform, siguiendo el flujo oficial de Meta.
4. Configurar un endpoint HTTPS de webhook y un token de verificación secreto.
5. Suscribir el webhook al evento de mensajes.
6. Guardar el token de acceso y el secreto en variables de entorno del backend, nunca en GitHub.
7. Probar mensajes entrantes y salientes con el número de prueba antes de habilitarlo para público.
8. Revisar las políticas de WhatsApp, consentimiento, ventanas de conversación y plantillas de mensajes aplicables.

## Importante

Esta entrega **no crea ni activa** el bot: no tenemos número, aplicación Meta, tokens ni webhook autorizado. No compartas esos secretos en el chat. Tampoco se debe conectar un número personal sin revisar antes las condiciones de Meta y el impacto sobre su uso habitual.

Documentación oficial:
- WhatsApp Cloud API: https://developers.facebook.com/docs/whatsapp/cloud-api/
- Inicio y configuración: https://developers.facebook.com/docs/whatsapp/cloud-api/get-started
- Webhooks: https://developers.facebook.com/docs/graph-api/webhooks/getting-started

## Integración futura con Ollama

Si se desea que WhatsApp utilice Ollama, el backend debe llamar a un servidor Ollama accesible de forma privada. No expongas directamente el puerto `11434` a internet. Usa autenticación, HTTPS, límites de uso y validación de entradas.
