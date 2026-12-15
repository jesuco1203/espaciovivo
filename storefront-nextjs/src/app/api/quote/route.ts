import { NextResponse } from "next/server";
import { buildQuoteMessage, validateQuote } from "@/lib/quote";
import { whatsappUrl } from "@/lib/site";

/**
 * Recibe una solicitud de cotización y devuelve el enlace de WhatsApp ya
 * armado.
 *
 * El negocio cierra por WhatsApp, así que ese es el canal de entrega real:
 * el lead no depende de que una base de datos acepte la escritura ni de que
 * alguien revise un panel. Cada solicitud queda además en el log del
 * contenedor (stdout) y, si existe `LEAD_WEBHOOK_URL`, se reenvía ahí.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const parsed = validateQuote(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { value, total } = parsed;
  const message = buildQuoteMessage(value, total);
  const url = whatsappUrl(message);

  const record = {
    at: new Date().toISOString(),
    name: value.name,
    phone: value.phone,
    email: value.email || null,
    district: value.district,
    address: value.address || null,
    details: value.details || null,
    items: value.items,
    total,
  };

  console.log("[quote]", JSON.stringify(record));

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    } catch (error) {
      console.error("[quote] webhook falló", error);
    }
  }

  return NextResponse.json({ ok: true, whatsappUrl: url, total });
}
