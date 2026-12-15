import { NextResponse } from "next/server";
import { buildQuoteMessage, validateQuote } from "@/lib/quote";
import { whatsappUrl } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";

/**
 * Recibe una solicitud de cotización, la guarda y devuelve el enlace de
 * WhatsApp ya armado.
 *
 * El negocio cierra por WhatsApp, así que ese es el canal de entrega real:
 * la pantalla de cotización abre el chat con todo escrito. Además cada lead
 * se guarda en `quote_requests` para no depender de que alguien vea el
 * mensaje, y se registra en el log del contenedor.
 *
 * La tabla solo acepta INSERT (RLS sin lectura para anon): la web no puede
 * leer lo que otros enviaron.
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

  /**
   * El guardado no debe frenar al cliente: si Supabase falla, la persona
   * igual tiene que llegar a WhatsApp.
   */
  try {
    const supabase = createPublicClient();
    const { error } = await supabase.from("quote_requests").insert({
      name: value.name,
      phone: value.phone,
      email: value.email || null,
      district: value.district,
      address: value.address || null,
      details: value.details || null,
      items: value.items,
      total,
    });
    if (error) console.error("[quote] no se guardó:", error.message);
  } catch (error) {
    console.error("[quote] no se guardó:", error);
  }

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
