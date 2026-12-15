import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Cliente de Supabase para contenido público, sin cookies.
 *
 * `lib/supabase/server.ts` lee cookies de sesión, y en Next.js cualquier
 * lectura de cookies vuelve la ruta dinámica: la página se renderiza en cada
 * visita y se sirve con `no-store`. El catálogo no depende de la sesión, así
 * que se lee con este cliente y las respuestas se pueden cachear.
 */
export function createPublicClient(revalidate = 300) {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input: RequestInfo | URL, init?: RequestInit) =>
          fetch(input, {
            ...init,
            // `next` no está en el tipo RequestInit de DOM, pero Next lo lee.
            next: { revalidate },
          } as RequestInit),
      },
    },
  );
}
