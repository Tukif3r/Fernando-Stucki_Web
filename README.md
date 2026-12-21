# Contacto STK — Fernando Martín Stucki

Portafolio profesional personal de Fernando Martín Stucki. React, TypeScript y Vite.

## Desarrollo local

Requiere Node.js compatible con Vite y npm.

```sh
npm ci
npm run dev
```

## Compilación

```sh
npm run build
npm run preview
```

El resultado de producción queda en `dist/`.

## Publicación en Netlify

- Para despliegue desde el repositorio: comando de compilación `npm run build`, directorio de publicación `dist`. La configuración se incluye en `netlify.toml`.
- Para despliegue manual: extraer el ZIP de despliegue y cargar la carpeta que contiene `index.html` y `assets/` en la sección de Deploys del sitio existente. No cargar el ZIP del código fuente como si fuera la versión compilada.
- No es necesario cambiar el dominio existente.

## Contenido y mantenimiento

- `src/App.tsx`: textos, enlaces de contacto, proyectos, publicaciones y navegación.
- `src/App.css`: estilos y adaptación a pantallas móviles.
- `public/`: imágenes originales, logo de STK Agro Intelligence e infografías.
- `index.html`: metadatos de la página.

Los enlaces de WhatsApp abren una conversación con un texto predefinido; no envían mensajes automáticamente. Las publicaciones muestran las infografías originales y enlazan al perfil de LinkedIn; el botón de presentación del piloto apunta al anuncio de STK Agro Intelligence. La aplicación piloto mantiene su acceso por invitación y no se publica su URL privada en este portafolio.

La web es informativa y estática; no almacena registros de prospectos ni integra una API de WhatsApp.
