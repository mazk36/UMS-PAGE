# UMS · UNI Motorsport

Sitio original inspirado en la estructura de FSUPV Team. React + TypeScript + Vite + Tailwind CSS 4 + Motion + Lucide + React Router. Identidad UMS aplicada desde los recursos suministrados por el equipo. Consulta `brand/IDENTIDAD-UMS.md` para fuente, códigos, variantes y límites.

## Ejecutar
Requiere Node.js 20.19+ o 22.12+ y npm.

```bash
npm ci
npm run dev
```

Abrir la dirección que imprime Vite. Para producción:

```bash
npm run build
npm run preview
```

## Dónde editar
- `src/data/site.ts`: textos, enlaces, imagen principal, integrantes, departamentos, noticias, patrocinadores y líneas de investigación.
- `src/styles/brand-tokens.css`: paleta oficial rotulada, tipografías provisionales y roles derivados.
- `src/styles/theme.css`: composición, espacios y reglas responsive. Tailwind se integra mediante el plugin de Vite; el diseño está centralizado principalmente en clases semánticas para facilitar cambios precisos.
- `src/components/HomeSections.tsx`: secciones independientes de la portada.
- `src/components/UI.tsx`: botones, títulos, contadores y animaciones.
- `src/layouts/Layout.tsx`: navegación, pie de página e invitación a colaborar.
- `src/pages/`: cada página y sus interacciones.
- `src/hooks/usePage.ts`: títulos y desplazamiento al navegar.
- `public/images/cars/`, `team/`, `news/`: fotografías por categoría.
- `public/logos/`: marca y patrocinadores.
- `public/videos/`: videos futuros.
- `public/documents/`: documentos descargables.

Para cambiar la portada, añadir el archivo a `public/images/` y modificar `site.hero`. Para añadir un miembro o patrocinador, usar los tipos `Member` y `Sponsor` de `site.ts`. Las noticias también usan rutas individuales por `slug`. Las noticias de muestra están rotuladas como ejemplo: al publicar noticias reales, actualizar la presentación de estado y fecha en `NewsCards` y `NewsDetail`, además de los datos.

Conservar cambios: solicitar modificaciones concretas en este chat; se puede continuar sobre este mismo código y Site sin reconstruir el proyecto. El ID de alojamiento está en `.openai/hosting.json` y debe preservarse.

## Contenido pendiente
Fuentes y vectores oficiales; historia, misión/visión aprobadas, integrantes, fotos, especificaciones, calendario, resultados, patrocinadores, dossier comercial, correo y redes oficiales. Las cifras de la portada describen la estructura propuesta (9 áreas y 4 etapas), no logros del equipo. El vehículo SVG es una ilustración conceptual original; no es un diseño de ingeniería del equipo.

## Contacto y privacidad
El formulario valida campos en el navegador, prepara un borrador y permite descargar un TXT. No envía mensajes. No existe backend, base de datos, analítica ni almacenamiento persistente propio. Para envío real conectar un servicio de correo o endpoint, configurar credenciales fuera del cliente, protección contra abuso y la política de privacidad correspondiente. Los enlaces sociales llevan a la explicación de los canales pendientes; no se inventan perfiles. El dossier descargable es una guía provisional en TXT, no una oferta oficial.

## Alojamiento
`npm run build` produce `dist/`. Netlify: build `npm run build`, publicación `dist`; `public/_redirects` permite las rutas SPA. Vercel: importar el proyecto como Vite; `vercel.json` configura las rutas. Para otro alojamiento configurar fallback de rutas desconocidas a `index.html`. El proyecto también está preparado para Sites con `.openai/hosting.json`. El dominio propio puede conectarse posteriormente. Antes de publicar una versión oficial completar los datos y metadatos, imagen social y textos legales; actualmente es un borrador privado.

## Calidad
Componentes secundarios cargados de forma diferida, SVG local ligero sin recursos externos obligatorios, imágenes con carga diferida, navegación semántica, enlaces de salto, estados accesibles en controles y respeto de movimiento reducido. Metadatos básicos y títulos por ruta; un SEO más avanzado puede requerir prerenderizado. No se garantiza un resultado de auditoría Lighthouse sin ejecutarla.

Consultar `ANALISIS-REFERENCIA.md` y `VERIFICACION.md` para decisiones y alcance de comprobación.

## Recursos UMS
`brand/official/` conserva los 13 originales. `brand/inventory.json` registra dimensiones y hashes. `public/logos/ums/` contiene las variantes de uso web, el favicon y la tarjeta social. Los PNG son opacos y no se alteraron sus colores. La identidad anterior se conserva solo como archivo histórico. Los tokens `--wine` iniciales se migraron a `--accent`.

## Sección retirada
Se eliminaron Monoplazas, las fichas individuales, su bloque de portada y sus accesos en navegación y pie. Las rutas antiguas muestran la página no encontrada.

## Actualización de contenido
Noticias, sus artículos y el bloque «En el taller» se retiraron de la web y de la navegación. La fotografía del equipo se muestra en blanco y negro y recupera el color con hover o foco de teclado.
