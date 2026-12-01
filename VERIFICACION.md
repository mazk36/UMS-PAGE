# Verificación de la versión inicial

- `npm run build`: TypeScript y compilación de Vite correctos.
- Servidor local Vite: respuesta HTTP 200.
- Navegador: portada, nosotros, equipo, monoplazas, ficha de concepto, competición, investigación, noticia individual, patrocinadores, información y ruta inexistente renderizan su encabezado.
- Filtro de noticias «Ingeniería»: una tarjeta visible.
- Acordeón de departamentos «Chasis»: estado expandido correcto.
- Formulario: entrada de datos de prueba y preparación local correctas, confirmación explícita de que no se ha enviado. No se envió ninguna comunicación.
- Menú móvil: apertura comprobada a 390 px.
- Portada: sin desbordamiento horizontal detectado a 390 px.
- Consola de las interacciones comprobadas: sin errores ni advertencias de la aplicación registrados.
- La revisión no equivale a una auditoría completa de accesibilidad, SEO o compatibilidad en todos los navegadores. No se ejecutó Lighthouse.

## Integración UMS — 1 de diciembre de 2026
- Identidad aplicada sobre el mismo proyecto y las mismas rutas; no se eliminaron secciones.
- 13 PNG originales conservados, verificados contra el ZIP mediante SHA-256.
- Marca de cabecera y pie cargada; relación de aspecto renderizada ≈ 2.579, fuente 704/273 ≈ 2.579. Sin filtros ni deformación.
- Portada revisada a 1440 × 1000, 768 × 1024 y 390 × 844. Sin desbordamiento horizontal detectado. Capturas de los tres tamaños guardadas con la entrega.
- Navegación interna recorrida: nosotros, equipo, departamentos, monoplazas, competición, investigación, noticias, patrocinadores y contacto. Tokens globales crimson #711610 y marca cargada en las comprobaciones.
- Menú móvil y submenú abren y cierran. Filtro «Ingeniería»: una tarjeta. Acordeón «Chasis»: aria-expanded=true.
- Formulario con datos de prueba: prepara borrador, confirma que no se envió y permite descargarlo. Descarga completada.
- Consola de producción durante estas comprobaciones: sin errores ni advertencias de la aplicación registrados.
- Contrastes calculados: Track White/UNI Crimson 10.45:1; Carbon Onyx/Track White 17.12:1; Titanium Silver/Obsidian Black 10.43:1. No constituye una auditoría WCAG completa.
- Metadatos OG/Twitter y favicon locales añadidos. La visualización en redes depende de su caché y del acceso al sitio, que sigue siendo privado.
- La vista previa de desarrollo se detuvo una vez; se reinició y se completaron las pruebas funcionales sobre la compilación de producción.
