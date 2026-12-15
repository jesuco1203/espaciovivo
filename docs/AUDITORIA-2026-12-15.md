# Auditoría Espacio Vivo — 15 dic 2026

Todo lo que sigue fue medido sobre producción (`espaciovivo.vip`) y sobre el
código en `storefront-nextjs/`. No hay estimaciones sin fuente.

---

## 1. Veredicto

El sitio ya está **indexado y bien estructurado para buscadores**, pero
**no es una tienda**: no cobra, no avisa a nadie cuando entra un pedido, no
guarda el contacto del cliente y no mide nada. La vitrina está construida; el
mostrador no existe.

Concretamente: un cliente puede completar el checkout hoy y **el pedido se
pierde** — se guardan solo dirección y total, nadie recibe aviso, y a los 5
segundos la web lo devuelve al home diciéndole "pedido procesado correctamente".

Ese es el hallazgo que manda sobre todos los demás.

---

## 2. Lo que ya está bien (no tocar)

| Área | Estado |
|---|---|
| Indexación | 45 URLs en sitemap, todas vivas; `site:espaciovivo.vip` devuelve fichas reales |
| JSON-LD | 31 `Product` con `offers`+`image`+`shippingDetails`+`hasMerchantReturnPolicy`, 4 `Service`, 4 `FAQPage`, `Organization`+`HomeGoodsStore` con `sameAs` |
| Canibalización | `noindex` en checkout, wishlist, search, order-confirmation |
| Enlazado interno | Footer enlaza 3 landings + 3 páginas de info; home tiene bloque de especialidades |
| Contenido base | 35 productos en 5 categorías, descripciones propias, `llms.txt` |
| CTA comercial | WhatsApp presente en 8 puntos (fichas, catálogo, landings, footer) |
| Marca | Instagram activo con 6 piezas reales; teléfono único y consistente |

La base SEO no hay que rehacerla. Hay que **profundizarla** y arreglar la
conversión.

---

## 3. Hallazgos, ordenados por daño comercial

### P0-1 · El checkout destruye el lead

`src/app/api/checkout/route.ts` inserta en `orders` solo tres campos:
`contact_id` (null para anónimos), `total_amount` y `shipping_address`.
**El nombre, el email y el teléfono que el cliente escribe en el formulario se
descartan.** No hay correo, no hay WhatsApp, no hay webhook, no hay pago.

Después, `order-confirmation/[orderId]` dice "¡Pedido Realizado con Éxito!" y
redirige al home en 5 segundos. El cliente cree que compró; nadie sabe que
existe. Si mañana entra un pedido real, se pierde al 100%.

Además: no hay costo de envío, no hay método de pago, no hay validación de
distrito, y el layout de `/checkout` tiene `title: "Carrito"`.

**Impacto:** todo el tráfico pagado u orgánico que llegue al carrito muere ahí.

### P0-2 · El catálogo no se puede comprar (y no debería poder)

- **29 de 35 productos (83%) tienen `stock_quantity = 0`** y aun así muestran
  botón de compra. No existe guarda de agotado.
- **4 productos no tienen precio > 0** (emiten `Service`, correcto) y
  **1 producto tiene precio `S/ 1.00`** (`id 40`, "Espejo translúcido Grid
  Black") — un precio placeholder visible en producción.
- Las 35 fichas tienen `product_images` **vacío**: no hay galería, solo imagen
  principal. La ficha promete varias fotos y muestra una.

En un negocio donde **todo se fabrica a medida**, un carrito con stock es una
mentira estructural. El stock 0 no es un bug de datos: es el síntoma de que el
modelo de venta es cotización, no e-commerce.

### P0-3 · Cero analítica

`grep` de `gtag|analytics|fbq|pixel|clarity|plausible|posthog` en `src/` →
**0 resultados**. Hoy no se puede responder: cuántas visitas hay, de dónde
vienen, qué producto se mira más, cuántos pulsan WhatsApp, en qué distrito
están, ni cuánto cuesta un lead.

Sin esto, cualquier decisión de marketing es opinión.

### P1-1 · Nada se cachea

Todas las rutas responden:

```
cache-control: private, no-cache, no-store, max-age=0, must-revalidate
```

TTFB medido: **1.50 s** en `/`, **1.12 s** en `/product/1`, **0.66 s** en
`/catalogo`. Es la causa de que el primer byte llegue tarde; el CDN no guarda
nada porque se le prohíbe. `revalidate = 3600` existe en `CategoryLanding`
pero no sirve de nada con esa cabecera.

### P1-2 · Peso de página alto para el mercado real

| Recurso | Medido |
|---|---|
| JS inicial (brotli) | **462 KB** en 12 chunks |
| CSS principal | 49.6 KB |
| Font Awesome desde `cdnjs` | 18.7 KB, **bloqueante, y redundante** (el proyecto ya usa `react-icons`) |
| Swiper desde `unpkg` | CSS externo bloqueante en `<head>` |
| Poppins | 5 `woff2` precargados, 9 pesos declarados |
| HTML del home | 203 KB sin comprimir |
| Video del hero | 1.24 MB (`preload="metadata"`, con poster correcto) |
| `/catalogo` | 8 imágenes = **2.3 MB** en viewport inicial; ~8.5 MB con la página completa |

`/catalogo` sirve 34 imágenes con `<img>` crudo y rewrite a Supabase: sin
`next/image`, sin `srcset`, sin AVIF/WebP. En 4G peruano eso son segundos de
pantalla en blanco.

### P1-3 · El catálogo no vende

`/catalogo` es un lookbook con 34 imágenes hardcodeadas: **sin precios, sin
medidas, sin filtros y sin un solo enlace a una ficha de producto**. El único
destino es WhatsApp. La página que debería ser el escaparate es un álbum.

### P2-1 · SEO: indexado sí, visible no

Búsquedas reales en Google (15 dic, `hl=es`):

| Consulta | Espacio Vivo |
|---|---|
| espejos a medida lima | fuera del top 9 orgánico |
| mamparas de baño lima | no aparece |
| espejos decorativos lima | no aparece |
| espejo led baño lima | no aparece |

Los resultados los ocupan Sodimac, Falabella, Promart, Padua, Vidriería
Velásquez, Belu Home. El trabajo de indexación está hecho; falta **contenido
que compita** y autoridad.

Y las landings no compiten porque son plantillas de 4 líneas: las tres
(`mamparas`, `espejos`, `estructuras`) comparten estructura, H2 casi idénticos
("Atención en Lima Metropolitana", "Preguntas frecuentes", "¿Tienes una medida
o idea?"), sin medidas típicas, sin rangos de precio, sin distritos, sin casos.

### P2-2 · GEO: buena base, poca materia citable

Bien: `llms.txt`, JSON-LD completo, FAQPage, datos de envío y garantía
estructurados. Falta lo que los motores generativos citan: **bloques de dato
concreto** ("un espejo de 180×70 con marco de metal cuesta entre S/ X y S/ Y
en Lima, se instala en 3–7 días"), tablas comparativas y respuestas cortas
autocontenidas.

### P2-3 · Detalles que restan confianza

- `alert()` como confirmación al agregar al carrito.
- La ficha no muestra estado de stock ni plazo real por pieza.
- El home pesa 203 KB de HTML y precarga tipografía que no se ve en el primer
  viewport.
- Sin prueba social: el negocio no tiene local ni RUC público, así que las
  fotos del proceso son **el único activo de confianza posible** y todavía no
  existen.

---

## 4. Qué medir (y con qué)

Stack propuesto, sin costo: **Umami** self-hosted en el mismo VPS (Docker en
Dokploy) + **Meta Pixel** solo si se pauta en Instagram.

Embudo mínimo, 6 eventos:

| Evento | Dónde | Para qué |
|---|---|---|
| `page_view` | global | tráfico y fuentes |
| `view_item` | ficha | qué producto atrae (y cuál no) |
| `whatsapp_click` | ficha / catálogo / landing | **la conversión real del negocio** |
| `quote_start` | cotizador | intención de compra |
| `quote_submit` | cotizador | lead entregado |
| `order` | checkout (si sobrevive) | venta |

Línea base hoy: **cero en todos**. La primera semana de datos vale más que
cualquier rediseño.

---

## 5. Propuesta: de vitrina a tienda

La tesis: **en un negocio a medida, la conversión no es "comprar", es
"cotizar con las medidas correctas"**. El sitio debe hacer que el cliente
llegue al WhatsApp con medidas, foto y acabado ya elegidos. Eso sube la tasa
de cierre y baja el ida y vuelta con Djanira.

### Fase A — Cerrar la fuga (esta semana, 1–2 días)

1. **Matar el falso checkout.** Reemplazarlo por "Solicitud de cotización":
   guarda nombre, teléfono, email, distrito, medidas y productos; envía
   correo interno + abre WhatsApp con todo prellenado; pantalla de gracias
   honesta ("te escribimos en menos de 24 h"), sin redirect.
2. **Analítica** (Umami) + los 6 eventos.
3. **`cache-control` público** con `s-maxage` en páginas estáticas y landings;
   `revalidate` real. TTFB objetivo < 400 ms.
4. **Higiene de catálogo:** quitar el precio `S/ 1.00`, decidir los 4 sin
   precio, ocultar o marcar "a pedido" los 29 con stock 0.

### Fase B — Convertir el catálogo en escaparate (1 semana)

5. **`/catalogo` con `next/image`**, AVIF/WebP y `sizes`; objetivo < 600 KB en
   viewport.
6. **Cada imagen enlaza a su ficha**; cada tarjeta muestra "Desde S/" y medida.
7. **Cotizador de medidas** (ancho × alto × tipo × acabado) que calcule un
   rango referencial con las tarifas reales de Djanira + margen, y entregue el
   WhatsApp prellenado. Es la pieza que vuelve la web *interactiva* de verdad.
8. **Quitar Font Awesome** (ya está `react-icons`) y autoconsultar Swiper.

### Fase C — Ganar visibilidad (2–4 semanas, continuo)

9. **Profundizar las 3 landings**: medidas típicas por ambiente, tabla de
   rangos de precio, tipos de apertura, distritos, plazos, 2–3 casos con
   medidas reales. Contenido único, no plantilla.
10. **Blog de medición**: "cómo medir tu espacio", "qué medida va en un baño
    de 1.5 m", "espejo vs mampara: qué cambia el precio". Cada artículo
    enlaza a su landing.
11. **Prueba social real**: fotos de medición, corte, marco e instalación
    (pendiente de ti). Sin reseñas inventadas.
12. **GEO**: bloques citables de precio/plazo + FAQPage ampliado en cada
    landing.

---

## 6. Backlog priorizado

| # | Acción | Impacto | Esfuerzo |
|---|---|---|---|
| 1 | Cotización real (datos + aviso + WhatsApp) | Crítico | 1 día |
| 2 | Analítica + 6 eventos | Crítico | 3 h |
| 3 | Cache headers | Alto | 2 h |
| 4 | Higiene de precios/stock | Alto | 2 h |
| 5 | Catálogo con `next/image` + enlaces | Alto | 1 día |
| 6 | Cotizador de medidas | Alto | 2–3 días |
| 7 | Landings con contenido único | Medio-alto | 3 días |
| 8 | Blog de medición + enlazado | Medio | continuo |
| 9 | Fotos de proceso | Medio-alto | depende de ti |

---

## 7. Lo que NO haría

- **Pasarela de pago.** Todo es a medida y con adelanto del 50%: la fricción
  no está en pagar, está en cotizar. Un checkout con tarjeta sería teatro.
- **Comprar tráfico** antes de tener analítica y cotizador: se pagaría por
  visitas que mueren en el carrito actual.
- **Reseñas o `aggregateRating` inventados.** Riesgo de penalización y de
  reputación, y contradice la política de no inventar prueba social.
- **Google Business Profile.** Sin local verificable, no procede.

---

## Anexo — Fase A ejecutada (15 dic, noche)

### Hallazgo que cambió el diagnóstico

`orders` y `contacts` tienen **RLS que rechaza al rol anon**, y el servidor
solo tiene la anon key (`SUPABASE_SERVICE_ROLE_KEY` no está en ningún env).
Es decir: el checkout y el newsletter **nunca pudieron guardar una sola fila**;
devolvían 500 desde el primer día. No era un bug de formulario — es que no
había dónde escribir.

### Qué se hizo

| Cambio | Archivo |
|---|---|
| `/checkout` es ahora solicitud de cotización: valida, guarda contacto, arma mensaje y abre WhatsApp | `src/app/checkout/page.tsx` |
| API nueva que valida y registra cada lead en el log; lista para `LEAD_WEBHOOK_URL` | `src/app/api/quote/route.ts`, `src/lib/quote.ts` |
| `/order-confirmation/*` redirige a `/checkout` (ya no hay pedido que confirmar) | `src/app/order-confirmation/[orderId]/page.tsx` |
| Analítica self-hosted en el mismo dominio, con eventos del embudo | `src/components/Analytics.tsx` + contenedor `espacio-stats` |
| Cliente de Supabase sin cookies: home, ficha, landings y sitemap dejaron de ser dinámicos | `src/lib/supabase/public.ts` |
| Fichas con `generateStaticParams`: 35 páginas en build | `src/app/product/[id]/page.tsx` |
| Umbral de precio: un relleno de S/ 1.00 se lee como "Consultar precio" y no emite oferta | `src/lib/price.ts` |
| Fuera testimonios inventados (María, Carlos, Laura) y el newsletter que comía correos | `src/app/HomePageContent.tsx` |
| `/api/newsletter` eliminado | — |

### Medido después del deploy

| Ruta | Antes | Ahora |
|---|---|---|
| `/` | `private, no-store` | `s-maxage=300` + `HIT` |
| `/product/1` | `private, no-store` | `s-maxage=300` + `HIT` |
| `/mamparas-de-bano-lima` | `private, no-store` | `s-maxage=300` + `HIT` |
| Analítica | 0 | 1 vista por ruta + eventos `whatsapp`, `quote-start`, `quote-submit` |

`product/40` (el del precio S/ 1.00) ya muestra "Consultar precio" y un botón
"Cotizar esta pieza"; el JSON-LD emite `Service`, no un `Product` con oferta.

### Sigue bloqueado (necesita tu mano)

1. **Esquema y datos en Supabase.** Sin login al dashboard o la service role
   key no se puede: añadir columnas de contacto a `orders`, crear tabla de
   eventos, corregir el precio S/ 1.00 y vaciar los 4 productos sin precio.
   Mientras tanto el lead vive en WhatsApp y en el log del contenedor.
2. **Fotos del proceso.** Sin ellas no hay prueba social real; el hueco de
   testimonios queda vacío a propósito.
3. **Flete a Huancayo** y **cliente de los 6 espejos**: los dos siguen en el
   aire desde la mañana.
