# TILA Web

Sitio institucional de TILA — Tecnología Inteligente Logística Argentina (www.tilalogistica.com), independiente de la app TILA.

## Titular

TILA es operada por **MSV TECNOLOGIA S.A.S.**
- CUIT: 30-71969768-9
- Domicilio legal: Senillosa 571, piso 1, (C1424) Ciudad Autónoma de Buenos Aires, Argentina
- Inscripción: Inspección General de Justicia (IGJ), 18 de noviembre de 2026

## Documentos legales

El sitio **no aloja** textos legales propios. El pie de página enlaza a las versiones vigentes publicadas:

| Documento | URL vigente | Alias en www.tilalogistica.com |
|---|---|---|
| Términos y Condiciones | https://tila-logistica.vercel.app/terminos | `/terminos` |
| Política de Privacidad | https://tila-logistica.vercel.app/privacidad | `/privacidad` |
| Contrato de Adhesión para Transportistas | https://tila-logistica.vercel.app/contrato-transportista | `/contrato-transportista` |
| Eliminar cuenta | https://tila-logistica.vercel.app/eliminar-cuenta | `/eliminar-cuenta` |

- Los alias se definen como redirecciones en `vercel.json`.
- Los enlaces antiguos `/#terminos` y `/#privacidad` (cuando los documentos estaban en ventanas modales) siguen funcionando: `script.js` los redirige a la versión vigente.
- Para actualizar un documento legal se modifica en su origen; este sitio no requiere cambios.

## Soporte y contacto

- Página de soporte: `/soporte` (archivo `soporte.html`). URL pública estable para App Store Connect y Google Play: https://www.tilalogistica.com/soporte
- WhatsApp: +54 9 11 5868-9383
- Correo comercial y formulario de contacto: contacto@tilalogistica.com (`api/contact.js`, vía Resend)
- Consultas legales y protección de datos: contacto@msvtecnologia.com

## Deploy

Proyecto estático en Vercel (`cleanUrls` activo: `soporte.html` se sirve como `/soporte`).
La variable `RESEND_API_KEY` debe estar configurada en Vercel para el formulario de contacto.
