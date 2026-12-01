# Publicación de UMS en GitHub Pages

- Repositorio: https://github.com/mazk36/ums
- Web pública: https://mazk36.github.io/ums/
- Rama de publicación: `main`.
- Automatización: `.github/workflows/pages.yml` compila y publica cada cambio de `main`.
- Compilación: `npm ci` y `npm run build:pages`.
- `vite.config.ts` usa `/ums/` en modo `github-pages`; el build normal mantiene `/`.
- `src/utils/asset.ts` adapta las rutas de recursos al alojamiento.
- React Router usa la ruta base de Vite.
- El build genera entradas HTML para páginas principales, fichas de vehículos y noticias. Así los accesos directos y las recargas tienen archivos estáticos en GitHub Pages. Nuevas fichas y noticias se incorporan automáticamente desde `src/data/site.ts`.
- `404.html` conserva la interfaz de página no encontrada para otras rutas.
- Los metadatos sociales apuntan a GitHub Pages en la compilación específica.
- El dominio gratuito de proyecto tiene la forma `cuenta.github.io/repositorio/`; «ums» es el nombre de proyecto en la dirección. No se ha comprado ni configurado un dominio propio.

Para continuar desde el chat se mantiene el proyecto de trabajo original y una copia GitHub preparada para publicación. Las credenciales, metadatos internos de Sites, dependencias instaladas y archivos temporales no se incluyen en el repositorio público.

El formulario sigue preparando consultas locales; no envía correo. Fotografías y datos oficiales pendientes permanecen identificados como provisionales.
