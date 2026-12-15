/**
 * Solicitud de cotización: validación y armado del mensaje de WhatsApp.
 *
 * Vive fuera del componente para que la API y el formulario usen exactamente
 * las mismas reglas. En este negocio todo se fabrica a medida, así que la
 * "conversión" es una cotización que llega completa al WhatsApp del taller,
 * no una orden de compra.
 */

import { SITE } from "./site";

export type QuoteItem = {
  name: string;
  size?: string | null;
  color?: string | null;
  quantity: number;
  price: number;
};

export type QuoteRequest = {
  name: string;
  phone: string;
  email: string;
  district: string;
  address: string;
  details: string;
  items: QuoteItem[];
};

const MAX_ITEMS = 20;
const MAX_TEXT = 600;

export function formatSoles(value: number) {
  return `S/ ${value.toFixed(2)}`;
}

export function quoteTotal(items: QuoteItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/** Deja solo dígitos y normaliza a formato internacional peruano. */
export function normalizePhone(input: string) {
  const digits = (input || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("51") && digits.length >= 11) return digits;
  if (digits.length === 9) return `51${digits}`;
  return digits;
}

function clean(value: unknown, max = MAX_TEXT) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function validateQuote(raw: unknown):
  | { ok: true; value: QuoteRequest; total: number }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Solicitud inválida." };
  }
  const body = raw as Record<string, unknown>;

  const name = clean(body.name, 120);
  if (name.length < 2) {
    return { ok: false, error: "Escribe tu nombre para poder responderte." };
  }

  const phone = normalizePhone(clean(body.phone, 30));
  if (phone.length < 9) {
    return { ok: false, error: "Necesitamos un WhatsApp válido (9 dígitos)." };
  }

  const email = clean(body.email, 160);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Revisa el correo: parece incompleto." };
  }

  const district = clean(body.district, 80);
  if (!district) {
    return { ok: false, error: "Indica el distrito o la ciudad de entrega." };
  }

  const items: QuoteItem[] = Array.isArray(body.items)
    ? (body.items as unknown[])
        .slice(0, MAX_ITEMS)
        .map((item) => {
          const row = (item ?? {}) as Record<string, unknown>;
          const quantity = Math.max(1, Math.min(20, Math.floor(Number(row.quantity) || 1)));
          const price = Math.max(0, Number(row.price) || 0);
          return {
            name: clean(row.name, 140) || "Pieza a medida",
            size: clean(row.size, 60) || null,
            color: clean(row.color, 60) || null,
            quantity,
            price,
          };
        })
        .filter((item) => item.name)
    : [];

  const value: QuoteRequest = {
    name,
    phone,
    email,
    district,
    address: clean(body.address, 240),
    details: clean(body.details, MAX_TEXT),
    items,
  };

  return { ok: true, value, total: quoteTotal(items) };
}

/** Mensaje que recibe el taller. Corto, ordenado y sin datos de más. */
export function buildQuoteMessage(quote: QuoteRequest, total: number) {
  const lines: string[] = [];
  lines.push("*Solicitud de cotización — Espacio Vivo*");
  lines.push("");

  if (quote.items.length > 0) {
    lines.push("*Piezas seleccionadas*");
    quote.items.forEach((item) => {
      const variant = [item.size, item.color].filter(Boolean).join(" · ");
      const label = variant ? `${item.name} (${variant})` : item.name;
      lines.push(`• ${item.quantity}× ${label}`);
    });
    if (total > 0) {
      lines.push(`Total referencial: ${formatSoles(total)}`);
    }
    lines.push("");
  }

  lines.push("*Datos de contacto*");
  lines.push(`Nombre: ${quote.name}`);
  lines.push(`WhatsApp: +${quote.phone}`);
  if (quote.email) lines.push(`Correo: ${quote.email}`);
  lines.push(`Entrega: ${quote.district}`);
  if (quote.address) lines.push(`Dirección o referencia: ${quote.address}`);
  if (quote.details) {
    lines.push("");
    lines.push("*Medidas y detalles*");
    lines.push(quote.details);
  }

  lines.push("");
  lines.push(
    `Quiero confirmar precio, plazo (${SITE.delivery}) e instalación antes de decidir.`,
  );

  return lines.join("\n");
}
