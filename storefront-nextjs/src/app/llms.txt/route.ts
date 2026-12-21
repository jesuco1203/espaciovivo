import { LLMS_TXT } from "@/lib/llms";

/**
 * `/llms.txt` como archivo de texto, no como página.
 *
 * Antes era una ruta de React y se servía con `text/html`: un motor
 * generativo que pide el archivo recibe HTML y no lo reconoce como llms.txt.
 */
export function GET() {
  return new Response(LLMS_TXT, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
