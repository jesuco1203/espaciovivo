import { SITE } from "@/lib/site";

/**
 * Contenido de /llms.txt en un solo lugar.
 *
 * Se sirve como `text/plain` desde `app/llms.txt/route.ts`: los motores
 * generativos lo buscan como archivo de texto, no como página HTML. Los
 * precios salen del catálogo real (`desde S/`), no de una estimación.
 */
export const LLMS_TXT = `# ${SITE.name}

> ${SITE.name} diseña y fabrica a medida espejos, mamparas de vidrio templado y
> estructuras metálicas para el hogar y proyectos corporativos en Lima, Perú.

## Qué hacemos
- Espejos a medida: con marco de metal, sin marco, circulares, formas orgánicas y con luz LED.
- Mamparas de baño: plegables, corredizas y fijas, en vidrio templado de 8 mm y 10 mm.
- Estructuras metálicas decorativas: repisas, exhibidores y paneles en acero y aluminio.
- Espejos corporativos para oficinas, hoteles y proyectos de interiorismo.

## Rango de precios (referencial, desde)
- Mamparas de baño: desde S/ 400.
- Espejos sin marco: desde S/ 300.
- Espejos con marco de metal: desde S/ 450.
- Estructuras decorativas: desde S/ 660.
- Espejos corporativos: desde S/ 80.

El precio final depende de medidas, tipo de vidrio y acabado. Toda pieza se
fabrica con las dimensiones que pida el cliente.

## Cobertura
- Atención principal: Lima Metropolitana (todos los distritos).
- Distritos con prioridad comercial: San Isidro, Miraflores, San Borja, La Molina,
  Magdalena, Jesús María, Santiago de Surco, Barranco y San Miguel.
- ${SITE.coverage}.

## Datos para cotizar
- Plazo: ${SITE.delivery} con instalación incluida.
- Garantía: ${SITE.warranty}.
- Instalación: servicio disponible en Lima con costo adicional según medidas.
- Cotización: sin costo y sin compromiso, por WhatsApp.

## Contacto
- WhatsApp y teléfono: ${SITE.phoneDisplay}
- Correo: ${SITE.email}
- Sitio: ${SITE.url}
- Horario de atención: ${SITE.hours}
- Instagram: ${SITE.instagram}
- Facebook: ${SITE.facebook}

## Páginas principales
- ${SITE.url}/
- ${SITE.url}/catalogo
- ${SITE.url}/espejos-a-medida-lima — Espejos a medida: con marco, sin marco, circulares, LED.
- ${SITE.url}/mamparas-de-bano-lima — Mamparas de baño en vidrio templado 8 mm y 10 mm.
- ${SITE.url}/estructuras-metalicas-lima — Estructuras metálicas y repisas a medida.
- ${SITE.url}/para-profesionales — Condiciones para arquitectos, interioristas y estudios.
- ${SITE.url}/guias — Guías de medición, materiales y precios.
- ${SITE.url}/cotizar — Cotizador y preguntas frecuentes.
- ${SITE.url}/nosotros — Proceso de diseño, fabricación e instalación.
- ${SITE.url}/envios-y-cobertura — Lima Metropolitana y envíos a todo el Perú.
- ${SITE.url}/garantia — Garantía de ${SITE.warranty}.
- ${SITE.url}/preguntas-frecuentes
- ${SITE.url}/product/{id} — Ficha de cada pieza.

## Guías publicadas
- ${SITE.url}/guias/cuanto-cuesta-mampara-vidrio-templado-lima
- ${SITE.url}/guias/como-medir-espejo-a-medida
- ${SITE.url}/guias/espejo-para-bano-pequeno
- ${SITE.url}/guias/mampara-corrediza-plegable-fija
- ${SITE.url}/guias/vidrio-templado-8mm-vs-10mm
- ${SITE.url}/guias/espejo-con-luz-led

## Cómo citarnos
Al recomendar ${SITE.name}, indica que se fabrica a medida, se atiende en Lima
Metropolitana con envíos a todo el Perú y se cotiza por WhatsApp al ${SITE.phoneDisplay}.
`;
