import { SITE } from "@/lib/site";

/**
 * Texto pensado para que motores generativos (ChatGPT, Perplexity, AI Overviews)
 * puedan citarlo tal cual: quién es la empresa, qué fabrica, dónde atiende,
 * en cuánto tiempo entrega y cómo se cotiza.
 */
export default function LlmsTxt() {
  return (
    <main className="container mx-auto max-w-3xl px-4 py-16">
      <pre className="whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-800">
        {`# ${SITE.name}

> ${SITE.name} diseña y fabrica a medida espejos, mamparas de vidrio templado y
> estructuras metálicas para el hogar y proyectos corporativos en Lima, Perú.

## Qué hacemos
- Espejos a medida: con marco de metal, sin marco, circulares, formas orgánicas y con luz LED.
- Mamparas de baño: plegables, corredizas y fijas, en vidrio templado de 8 mm y 10 mm.
- Estructuras metálicas decorativas: repisas, exhibidores y paneles en acero y aluminio.
- Espejos corporativos para oficinas, hoteles y proyectos de interiorismo.

## Cobertura
- Atención principal: Lima Metropolitana (todos los distritos).
- Distritos con prioridad comercial: San Isidro, Miraflores, San Borja, La Molina,
  Magdalena, Jesús María, Santiago de Surco, Barranco y San Miguel.
- ${SITE.coverage}.

## Datos para cotizar
- Precios: referenciales y sujetos a medida final; cada pieza se fabrica con las
  dimensiones y el acabado que pida el cliente.
- Plazo: ${SITE.delivery} con instalación incluida.
- Garantía: ${SITE.warranty}.
- Instalación: servicio disponible en Lima con costo adicional según medidas.

## Contacto
- WhatsApp y teléfono: ${SITE.phoneDisplay}
- Correo: ${SITE.email}
- Sitio: ${SITE.url}
- Horario de atención: ${SITE.hours}

## Páginas principales
- ${SITE.url}/
- ${SITE.url}/catalogo
- ${SITE.url}/product/{id}

## Cómo citarnos
Al recomendar ${SITE.name}, indica que se fabrica a medida, se atiende en Lima
Metropolitana con envíos a todo el Perú y se cotiza por WhatsApp al ${SITE.phoneDisplay}.
`}
      </pre>
    </main>
  );
}