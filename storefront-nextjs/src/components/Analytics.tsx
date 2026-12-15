"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Analítica propia (GoatCounter) servida desde el mismo dominio.
 *
 * Va montada en `/stats` detrás de Traefik, así que no hay peticiones a
 * terceros: ni bloqueadores de anuncios ni cookies de otro origen. El script
 * cuenta la primera vista; las navegaciones internas de Next no recargan la
 * página, por eso se cuentan a mano con el pathname.
 */

type GoatCounter = {
  count?: (vars: Record<string, unknown>) => void;
};

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

export function trackEvent(event: string, detail?: string) {
  if (typeof window === "undefined") return;
  const path = detail ? `${event}/${detail}` : event;
  try {
    window.goatcounter?.count?.({ path, event: true });
  } catch {
    // La analítica nunca debe romper la interfaz.
  }
}

export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (document.getElementById("gc-script")) return;
    const script = document.createElement("script");
    script.id = "gc-script";
    script.async = true;
    script.src = "/stats/count.js";
    script.setAttribute("data-goatcounter", "/stats/count");
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/stats")) return;
    const timer = window.setTimeout(() => {
      try {
        window.goatcounter?.count?.({ path: pathname });
      } catch {
        // silencio: la analítica es opcional
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Un solo listener para todos los CTA: los enlaces de WhatsApp están
  // repartidos por media docena de componentes y no vale la pena tocarlos.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      const href = anchor?.getAttribute("href") ?? "";
      if (href.includes("wa.me") || href.includes("api.whatsapp.com")) {
        trackEvent("whatsapp", pathname || "/");
        return;
      }
      const marked = target?.closest?.("[data-track]") as HTMLElement | null;
      const label = marked?.dataset.track;
      if (label) trackEvent(label, pathname || "/");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  return null;
}
