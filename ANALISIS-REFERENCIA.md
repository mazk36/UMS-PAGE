# Análisis de referencia y decisiones
Referencia: https://fsupv2017.webs.upv.es/ — inspeccionada el 1 de diciembre de 2026.

La lectura inicial del índice de búsqueda devolvió una portada antigua. El HTML y la vista del navegador mostraron una versión más reciente; se tomó esta última como referencia.

## Observado
- Cabecera blanca cálida con borde guinda, marca a la izquierda y enlaces en mayúsculas. Menú de «Sobre nosotros» con equipo, departamentos, prototipos, competición y driverless. Acceso destacado a incorporación.
- Portada con imagen a pantalla ancha, título deportivo de gran tamaño, descripción y dos CTA. La imagen observada presenta un monoplaza en competición.
- Jerarquía: introducción del prototipo, estadísticas, misión, Formula Student, cuatro etapas del año, prototipos, driverless, noticias e invitaciones para integrantes y empresas.
- La identidad emplea guinda, tonos claros y negro, GoodTimes para títulos e Inter entre sus fuentes locales precargadas. Se crearon tipografías de sistema contundentes sin redistribuir sus archivos.
- Galerías con controles de anterior/siguiente, reproducción automática pausable y acceso a fotos/video; navegación hacia fichas de prototipos y noticias.
- Pie de página en columnas: equipo, competición, participación, redes, contacto y enlaces legales. Banner de consentimiento para servicios externos.
- El CSS inspeccionado cambia a navegación móvil en torno a 900 px y ofrece submenús accesibles mediante foco y hover en escritorio.

## Adaptación original
La nueva versión conserva la progresión y las composiciones amplias, pero usa blanco, negro y guinda centralizados. Se implementaron portada, estadísticas descriptivas, misión/visión propuestas, proceso de ingeniería, concepto del monoplaza, noticias de muestra, categorías de aliados y llamada a participar.

No se reutilizaron código, fotos, logos, fuentes ni textos institucionales de FSUPV. La imagen principal es un SVG original explícitamente conceptual. Las fotos reales podrán reemplazarlo sin alterar la arquitectura. No se incorporaron videos externos o carruseles automáticos sin material: se eligieron imágenes estáticas y animaciones de entrada con preferencia de movimiento reducido.

Se crearon rutas propias para todas las páginas solicitadas y fichas por slug. La investigación incluye conducción autónoma únicamente como posible línea, sin afirmar que exista esa capacidad. Los equipos, patrocinadores, resultados y especificaciones desconocidos permanecen vacíos o pendientes.

## Límites del análisis
Se observaron la portada en navegador, su árbol de navegación y el HTML/CSS disponible. No se realizó una auditoría exhaustiva de cada página secundaria, cada animación ni cada tamaño de pantalla del sitio original. Las páginas secundarias nuevas se basan en la estructura observada y en el encargo del usuario. No se pretende una réplica píxel a píxel.
