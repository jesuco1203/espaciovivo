"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Analítica propia (GoatCounter) servida desde el mismo dominio.
 *
 * Va montada en `/stats` detrás de Traefik, así que no hay peticiones a
 * terceros: ni bloqueadores de anuncios ni cookies de otro origen.
 *
 * `count.js` cuenta la página al cargar por su cuenta. Como Next no recarga
 * al navegar, se desactiva ese conteo (`no_onload`) y se cuenta una vez por
 * ruta desde acá: así no hay vistas duplicadas en la primera carga ni
 * páginas invisibles en las navegaciones internas.
 */

type GoatCounter = {
  count?: (vars: Record<string, unknown>) => void;
  no_onload?: boolean;
};

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

const SCRIPT_ID = "gc-script";

/**
 * Eventos que llegan antes que el script (por ejemplo al montar /checkout).
 * Sin esta cola se pierden en silencio, que es justo el paso del embudo que
 * interesa medir.
 */
const pending: Array<Record<string, unknown>> = [];

function send(vars: Record<string, unknown>) {
  try {
    window.goatcounter?.count?.(vars);
  } catch {
    // La analítica nunca debe romper la interfaz.
  }
}

function flush() {
  while (pending.length > 0) {
    const vars = pending.shift();
    if (vars) send(vars);
  }
}

export function trackEvent(event: string, detail?: string) {
  if (typeof window === "undefined") return;
  const path = detail ? `${event}/${detail}` : event;
  const vars = { path, event: true };
  if (window.goatcounter?.count) {
    send(vars);
    return;
  }
  pending.push(vars);
  whenReady(flush);
}

/** Ejecuta el callback en cuanto `count.js` esté disponible. */
function whenReady(callback: () => void) {
  if (window.goatcounter?.count) {
    callback();
    return;
  }
  const script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
  if (!script) return;
  script.addEventListener("load", callback, { once: true });
}

export default function Analytics() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    // `no_onload` tiene que existir antes de que el script se ejecute.
    window.goatcounter = { ...(window.goatcounter ?? {}), no_onload: true };

    if (document.getElementById(SCRIPT_ID)) return;
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = "/stats/count.js";
    script.dataset.goatcounter = "/stats/count";
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/stats")) return;
    // Sin query: `?utm=...` fragmentaría la misma página en varias rutas.
    const path = pathname;
    if (lastPath.current === path) return;
    lastPath.current = path;
    whenReady(() => {
      try {
        window.goatcounter?.count?.({ path });
      } catch {
        // silencio: la analítica es opcional
      }
    });
  }, [pathname]);

  // Un solo listener para todos los CTA: los enlaces de WhatsApp están
  // repartidos por media docena de componentes y no vale la pena tocarlos.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      const href = anchor?.getAttribute("href") ?? "";
      if (href.includes("wa.me") || href.includes("api.whatsapp.com")) {
        trackEvent("whatsapp", window.location.pathname);
        return;
      }
      const marked = target?.closest?.("[data-track]") as HTMLElement | null;
      const label = marked?.dataset.track;
      if (label) trackEvent(label, window.location.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
