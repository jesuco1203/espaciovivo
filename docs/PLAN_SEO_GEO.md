# Plan SEO + GEO + Social — Espacio Vivo

Borrador vivo. Última actualización: 2026-11-27.

## Modelo de negocio (restricción central)

- Espacio Vivo **capta clientes** y **comisiona** a una fábrica asociada. No hay showroom propio.
- Cobertura: **Lima Metropolitana (foco)** + envíos a todo el Perú. Huancayo queda como secundario.
- Sin razón social ni RUC todavía. No se publica información fiscal.
- Producción: **Dokploy en VPS Hetzner** (`135.181.151.188`), app `espacio-vivo-web-g5n94k`, build nixpacks desde `github.com/jesuco1203/espaciovivo` (raíz del repo).

## Consecuencia estratégica

Google prohíbe Perfil de Empresa para negocios 100 % online sin servicio presencial, y no admite talleres de un tercero para verificar. Por eso:

- **No** se filma el taller para Google Business Profile.
- La presencia local se construye con **contenido + páginas de distrito + reseñas propias + redes**, no con un pin en Maps.
- El negocio se presenta como **intermediario curador** con fabricantes socios: es la verdad y es diferencial de marca.

## Estado del código (local, sin desplegar)

- Teléfono: `+51 983 724 711` centralizado en `storefront-nextjs/src/lib/site.ts`.
- Lima como mercado principal; Huancayo eliminado del sitio.
- Mensaje "fabricantes" en metadata, home, footer y nosotros.
- Sello "Fabricado a medida" en todas las tarjetas y fichas; chip "A medida" en colecciones.

## Pendiente crítico de indexación

- Canonical por producto (hoy todas apuntan a la home).
- `title` / `description` únicos por ficha.
- `noindex` en checkout, confirmación, wishlist, search.
- Sitemap con `/catalogo` y páginas nuevas.
- Schema `Product`, `BreadcrumbList`, `FAQPage`, `Organization`.
- Search Console + Bing + GA4.
- Quitar `beadecorperu` y otros hosts de terceros del `remotePatterns` (hoy en `next.config.js`).

## Distritos objetivo (sectores A/B de Lima)

Miraflores, San Isidro, La Molina, Surco, San Borja, Jesús María, Lince, Magdalena, Barranco, San Miguel (a validar con datos de ventas y ads).

Regla: una landing por distrito **solo si hay proyectos o testimonios reales ahí**. Sin contenido clonado.

## Riesgo de imagen

`public/images/nosotros/nosotros.webp` es una cocina de banco de imágenes. Debe reemplazarse antes de cualquier campaña.