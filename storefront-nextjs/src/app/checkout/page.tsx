"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { DISTRICTS, SITE } from "@/lib/site";
import { formatSoles } from "@/lib/quote";
import { trackEvent } from "@/components/Analytics";

/**
 * Solicitud de cotización.
 *
 * Antes esta pantalla se llamaba "Checkout" y creaba una orden que nadie
 * recibía. Aquí no se cobra nada: se recogen los datos y las medidas, y el
 * pedido sale por WhatsApp ya redactado, que es donde el taller responde.
 */

const OTROS_DESTINOS = [
  "Otro distrito de Lima",
  "Otra ciudad del Perú",
];

export default function CotizarPedidoPage() {
  const { cartItems, totalPrice } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    district: "",
    address: "",
    details: "",
  });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState("");

  const items = useMemo(
    () =>
      cartItems.map((item) => ({
        name: item.name,
        size: item.size ?? null,
        color: item.color ?? null,
        quantity: item.quantity,
        price: item.price,
      })),
    [cartItems],
  );

  // Quien llega aquí ya está cotizando: es el paso más caro del embudo.
  useEffect(() => {
    trackEvent("quote-start");
  }, []);

  const update = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setFallbackUrl("");

    if (!consent) {
      setError("Marca la casilla para que podamos responderte por WhatsApp.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "No pudimos enviar la solicitud.");
      }

      trackEvent("quote-submit", items.length > 0 ? "con-piezas" : "solo-medidas");

      // WhatsApp en la misma pestaña: en móvil es la vía más confiable.
      setFallbackUrl(data.whatsappUrl);
      window.location.href = data.whatsappUrl;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No pudimos enviar la solicitud.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-14">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm uppercase tracking-[0.18em] text-[#B08D57] mb-3">
          Paso 1 de 2
        </p>
        <h1 className="title-font text-3xl md:text-4xl mb-3">
          Solicita tu cotización
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Cuéntanos qué pieza necesitas y para dónde. Al enviar se abre WhatsApp
          con todo escrito: solo tienes que pulsar enviar. Te respondemos con
          precio, acabado y plazo de {SITE.delivery}.
        </p>

        <div className="grid md:grid-cols-[1fr_320px] gap-10">
          <form onSubmit={handleSubmit} className="order-2 md:order-1">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nombre y apellido" required>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  required
                  autoComplete="name"
                  className={inputClass}
                />
              </Field>

              <Field label="WhatsApp" required>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="983 724 711"
                  className={inputClass}
                />
              </Field>

              <Field label="Correo (opcional)">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  autoComplete="email"
                  className={inputClass}
                />
              </Field>

              <Field label="Distrito o ciudad" required>
                <select
                  value={form.district}
                  onChange={(e) => update("district", e.target.value)}
                  required
                  className={inputClass}
                >
                  <option value="">Elige una opción</option>
                  {DISTRICTS.map((district) => (
                    <option key={district.slug} value={district.name}>
                      {district.name}
                    </option>
                  ))}
                  {OTROS_DESTINOS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Dirección o referencia" className="mt-4">
              <input
                type="text"
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
                autoComplete="street-address"
                placeholder="Calle, número, distrito"
                className={inputClass}
              />
            </Field>

            <Field label="Medidas y detalles" className="mt-4">
              <textarea
                value={form.details}
                onChange={(e) => update("details", e.target.value)}
                rows={4}
                placeholder="Ej.: 180 × 70 cm, con luz LED, para el baño principal."
                className={inputClass}
              />
            </Field>

            <label className="flex items-start gap-3 mt-5 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#B08D57]"
              />
              <span>
                Autorizo que me contacten por WhatsApp para enviarme la
                cotización.
              </span>
            </label>

            {error && (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {error}
              </p>
            )}

            {fallbackUrl && (
              <p className="mt-4 text-sm text-gray-700">
                Si WhatsApp no se abrió,{" "}
                <a
                  href={fallbackUrl}
                  className="underline font-medium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  pulsa aquí para enviar tu solicitud
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full sm:w-auto bg-[#B08D57] hover:bg-[#96763f] disabled:opacity-60 text-gray-900 font-semibold py-3 px-8 rounded-full transition"
            >
              {loading ? "Preparando el mensaje…" : "Enviar por WhatsApp"}
            </button>

            <p className="mt-3 text-xs text-gray-500">
              No se cobra nada ahora. Primero confirmamos precio, acabado y
              fecha de instalación.
            </p>
          </form>

          <aside className="order-1 md:order-2">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h2 className="font-semibold mb-3">Tu selección</h2>

              {items.length === 0 ? (
                <p className="text-sm text-gray-600">
                  Aún no elegiste piezas. Puedes enviar la solicitud igual con
                  tus medidas, o{" "}
                  <Link href="/catalogo" className="underline">
                    ver el catálogo
                  </Link>
                  .
                </p>
              ) : (
                <>
                  <ul className="divide-y divide-gray-100">
                    {cartItems.map((item) => (
                      <li key={item.id} className="flex gap-3 py-3">
                        <Image
                          src={item.image || "/placeholder-600x600.svg"}
                          alt={item.name}
                          width={56}
                          height={56}
                          className="w-14 h-14 rounded-md object-cover bg-gray-100"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium leading-snug line-clamp-2">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {item.quantity}×{" "}
                            {[item.size, item.color].filter(Boolean).join(" · ")}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200 text-sm">
                    <span className="text-gray-600">Referencial</span>
                    <span className="font-semibold">
                      {formatSoles(totalPrice)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Precio referencial. La cotización final se ajusta a las
                    medidas reales.
                  </p>
                </>
              )}
            </div>

            <div className="mt-4 text-sm text-gray-600 space-y-1">
              <p>Garantía de {SITE.warranty}.</p>
              <p>Instalación coordinada en Lima.</p>
              <p>Envíos a todo el Perú.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#B08D57] focus:ring-2 focus:ring-[#B08D57]/20";

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs font-medium uppercase tracking-wide text-gray-500 mb-1.5">
        {label}
        {required && <span className="text-[#B08D57]"> *</span>}
      </span>
      {children}
    </label>
  );
}
