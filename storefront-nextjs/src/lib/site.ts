/**
 * Datos de contacto y marca en un solo lugar.
 *
 * El número de WhatsApp se había copiado a mano en cinco archivos y quedó
 * apuntando al proyecto anterior. Cualquier cambio futuro debe hacerse aquí.
 */
export const SITE = {
  name: "Espacio Vivo",
  url: "https://espaciovivo.vip",
  email: "hola@espaciovivo.vip",
  /** Formato visible para las personas. */
  phoneDisplay: "+51 983 724 711",
  /** Formato para enlaces tel:. */
  phoneE164: "+51983724711",
  /** Solo dígitos, como lo espera la API de WhatsApp. */
  whatsapp: "51983724711",
  city: "Lima",
  region: "Lima",
  country: "PE",
  addressLine: "Lima, Perú",
  coverage: "Atención en Lima Metropolitana y envíos a todo el Perú",
  /** Plazo de fabricación + entrega con instalación incluida. */
  delivery: "3 a 7 días",
  warranty: "1 año",
  hours: "L-V: 9:00 - 19:00",
  /** Perfiles oficiales. Se usan en sameAs del JSON-LD y en el footer. */
  instagram: "https://www.instagram.com/espaciovivo.vip/",
  facebook: "https://www.facebook.com/profile.php?id=61596919354952",
} as const;

/**
 * Distritos de Lima Metropolitana donde se da prioridad comercial.
 * Los distritos con `verified` tienen proyectos reales y pueden tener landing.
 */
export const DISTRICTS = [
  { slug: "san-isidro", name: "San Isidro", verified: false },
  { slug: "miraflores", name: "Miraflores", verified: false },
  { slug: "san-borja", name: "San Borja", verified: false },
  { slug: "la-molina", name: "La Molina", verified: false },
  { slug: "magdalena", name: "Magdalena", verified: false },
  { slug: "jesus-maria", name: "Jesús María", verified: false },
  { slug: "surco", name: "Santiago de Surco", verified: false },
  { slug: "barranco", name: "Barranco", verified: false },
  { slug: "san-miguel", name: "San Miguel", verified: false },
] as const;

/** Texto reutilizable para reforzar cobertura sin prometer un local. */
export const COVERAGE_NOTE =
  "Fabricamos a medida en Lima Metropolitana y enviamos a todo el Perú.";

/** Enlace de WhatsApp con un mensaje inicial opcional. */
export function whatsappUrl(text?: string) {
  const base = `https://api.whatsapp.com/send?phone=${SITE.whatsapp}`;
  if (!text) return base;
  return `${base}&text=${encodeURIComponent(text)}`;
}
