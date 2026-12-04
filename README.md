# Asturias a la Mesa

Agenda digital especializada en jornadas gastronómicas de Asturias.

## Tecnología
- Next.js + TypeScript
- Contenidos locales en JSON (sin base de datos)
- CSS propio, diseño responsive
- GitHub como repositorio y Netlify para despliegue

## Desarrollo local
```bash
npm install
npm run dev
```
Abre http://localhost:3000.

## Actualización semanal
Las jornadas se mantienen en `src/data/jornadas.json`. Antes de publicar una jornada, comprobar fechas, localidad y datos prácticos en fuentes fiables. Actualizar `ultima_verificacion` y `fuente_url`. No completar con suposiciones precios, menús o participantes no confirmados.

## Despliegue en Netlify
Importar este repositorio desde Netlify y mantener el comando de build `npm run build`. Netlify detecta Next.js y aplica su adaptador de despliegue.

## Dominio
Configurar la variable de entorno `NEXT_PUBLIC_SITE_URL` con el dominio definitivo (incluyendo https://) en Netlify. Mientras no se configure, los metadatos usan example.com como valor provisional.
