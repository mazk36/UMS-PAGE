# Identidad UMS · UNI Motorsport

## Fuente y alcance

Paquete localizado: `/home/marcelomiiii/Downloads/LOGO OFICIAL UMS.zip`, modificado el 1 de diciembre de 2026 a las 17:06 (America/Lima), la descarga más reciente relacionada con UMS. Contiene 13 PNG RGB opacos de 800 × 800 px, sin carpetas, fuentes ni documentos adjuntos. Los originales permanecen intactos en Descargas; se conservaron copias exactas en `brand/official/` y sus SHA-256 en `brand/inventory.json`.

La lámina `1.png` muestra la identidad y los códigos cromáticos. Es la referencia normativa disponible, pero no equivale a un manual completo: no especifica familias tipográficas, jerarquía cromática formal, áreas de protección, retícula, tamaños mínimos ni restricciones detalladas.

## Paleta rotulada en la lámina

| Color | HEX | RGB | Uso aplicado en la web |
|---|---|---|---|
| Obsidian Black | #050505 | 5, 5, 5 | Portada y fondos profundos |
| Carbon Onyx | #111113 | 17, 17, 19 | Superficies oscuras, texto sobre claro |
| Titanium Silver | #B8BAB7 | 184, 186, 183 | Texto secundario sobre oscuro, detalles técnicos |
| UNI Crimson | #711610 | 113, 22, 16 | Botones, líneas y énfasis |
| Track White | #F4F4F1 | 244, 244, 241 | Superficies claras y texto sobre oscuro |

La jerarquía aplicada (negros y blanco dominantes, crimson como acento, plata secundaria) es una decisión web coherente, no una regla suministrada. No hay colores complementarios adicionales declarados. Las transparencias y mezclas de estos tonos se centralizan como roles derivados en `src/styles/brand-tokens.css`.

**Discrepancia de origen:** el rojo y algunos neutros visibles en los PNG no coinciden exactamente con sus HEX rotulados. Se respetan los códigos escritos para la interfaz y los píxeles originales para los logotipos. Los fondos de los PNG son #010101, #F3F1ED y, en `11.png`, #B3B1AD; son valores muestreados del recurso, no nuevos colores oficiales. No se recolorearon las marcas para forzar coincidencias.

## Inventario visual

| Archivo | Contenido observado |
|---|---|
| 1.png | Lámina de marca y cinco códigos de color |
| 2.png | Marca UMS + UNI Motorsport + lema, sobre negro |
| 3.png | Marca UMS + UNI Motorsport sin lema, sobre negro |
| 4.png | Acrónimo UMS a color sin descriptor, sobre negro |
| 5.png | Acrónimo blanco sobre negro |
| 6.png | Acrónimo plata sobre negro |
| 7.png | Acrónimo rojo sobre negro |
| 8.png | Acrónimo negro sobre fondo claro |
| 9.png | Acrónimo plata sobre fondo claro; contraste reducido |
| 10.png | Acrónimo rojo sobre fondo claro |
| 11.png | Acrónimo negro sobre fondo plata |
| 12.png | Marca completa y lema con acabado metálico |
| 13.png | Otra versión completa con acabado metálico y diferencias de dibujo |

`12.png` y `13.png` presentan pequeñas diferencias formales: se guardaron como alternativas, sin mezclarlas con la versión plana. Se seleccionó `3.png` como firma principal de navegación por su legibilidad a pequeña escala; no se afirma que el paquete establezca esa prioridad. Se usa el acrónimo completo para el favicon: no existe un isotipo independiente suministrado y no se aisló ni redibujó ninguna letra.

## Tipografía y lenguaje visual

No se incluyeron TTF, OTF, WOFF/WOFF2 ni nombres de familias oficiales. El lettering del logotipo está integrado en el PNG y no se sustituyó por texto. La web mantiene una selección de sistema provisional, centralizada (`Arial/Helvetica` para lectura, `Arial Narrow/Impact/Arial` para titulares). No se presenta como tipografía oficial.

Rasgos observados: inclinación hacia delante, cortes angulares, trazos de velocidad, acrónimo compacto, contraste rojo/negro/plata, tratamientos metálicos y lema «Pasión que construye. Visión que compite.». Se trasladan a jerarquía tipográfica deportiva, líneas diagonales, divisiones precisas y animaciones breves ya existentes, respetando movimiento reducido.

## Integración y protección de los recursos

- `public/logos/ums/`: derivados de uso web, variantes, favicon e imagen social.
- Se recortó exclusivamente el lienzo exterior vacío de copias de trabajo con margen adicional de 28 px. No se alteraron colores, trazados, proporciones ni elementos de las marcas. El encuadre completo de cada composición se conserva.
- Los PNG mantienen sus fondos originales; no se simula transparencia ni se vectorizan mediante trazados aproximados.
- Las dimensiones intrínsecas y `height:auto` impiden deformaciones. No se aplica filtro de inversión, recoloración ni recorte CSS a las marcas.
- El espacio de protección y tamaño en cabecera/pie son criterios reversibles de implementación. No existen medidas oficiales aportadas.
- La tarjeta social de 1200 × 630 conserva la composición de `2.png`, centrada sobre negro con línea crimson. El favicon conserva todo el acrónimo de `4.png`, reducido proporcionalmente sobre su fondo.
- La marca provisional anterior se archivó fuera de la carpeta pública; no se utiliza.

## Pendiente de recibir o confirmar

1. Fuentes y licencias oficiales de uso web, o nombres verificables de las familias.
2. Archivos vectoriales maestros (SVG, PDF vectorial, AI/EPS) y versiones transparentes aprobadas.
3. Confirmación del HEX de UNI Crimson frente al rojo visible de los recursos.
4. Manual con márgenes, tamaño mínimo, jerarquía de variantes y usos restringidos.
5. Elección oficial entre las variantes planas y metálicas si se desea cambiar la firma principal.

Las fotografías, videos, integrantes, especificaciones y patrocinadores siguen pendientes tal como se acordó. No se modificó su contenido para esta integración de identidad.

## Bloque de participación
La sección «Únete al equipo / Colabora con nosotros» usa Anton, fuente de interfaz autoalojada bajo SIL Open Font License (licencia en `public/fonts/Anton-OFL.txt`). Es una elección editorial para aproximar la referencia, no una tipografía oficial suministrada de UMS.
