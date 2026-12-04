# Asturias a la Mesa · Sanity Studio

Panel editorial para gestionar jornadas gastronómicas, establecimientos, imágenes y metadatos SEO.

## Despliegue online

El panel se publica en Sanity Hosting en:

https://asturias-a-la-mesa.sanity.studio

El workflow de GitHub Actions despliega el Studio cuando cambian archivos dentro de `studio/` o cuando se lanza manualmente.

En GitHub hay que crear el secreto del repositorio:

- Nombre: `SANITY_AUTH_TOKEN`
- Valor: token de Sanity con permiso para desplegar el Studio.

No guardar nunca el token en este repositorio ni en archivos del proyecto.

Proyecto: `0klidosb`
Dataset: `production`
