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
Importar este repositorio desde Netlify y mantener el comando de build `npm run build`. El archivo `netlify.toml` configura el adaptador oficial de Next.js para Netlify.

## Dominio
Antes de publicar, sustituir `asturiasalamesa.es` en los metadatos, sitemap y configuración por el dominio definitivo si fuera diferente.
