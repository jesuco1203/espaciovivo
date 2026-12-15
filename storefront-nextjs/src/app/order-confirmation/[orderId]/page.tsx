import { redirect } from "next/navigation";

/**
 * Ruta heredada del checkout anterior. Ahora el pedido se envía por
 * WhatsApp desde /checkout, así que cualquier enlace viejo aterriza ahí.
 */
export default function OrderConfirmationPage() {
  redirect("/checkout");
}
