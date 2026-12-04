# Roadmap SEO + GEO + Redes — Espacio Vivo

**Documento maestro.** Sol es el director del proyecto; Luna ejecuta las tareas asignadas.
Última actualización: 2026-11-27.

---

## 0. Contexto del negocio (restricciones reales)

| Dato | Valor |
|---|---|
| Negocio | Captación de clientes para una fábrica asociada. **No hay showroom ni taller propio.** Espacio Vivo comisiona por venta. |
| Mercado principal | **Lima Metropolitana** (todos los distritos). |
| Cobertura | Envíos a todo el Perú. Huancayo queda secundario. |
| Distritos prioritarios | San Isidro, Miraflores, San Borja, La Molina, Magdalena, Jesús María, Surco, Barranco, San Miguel. |
| Precios | Referenciales (“desde”), todo se fabrica a medida. |
| Garantía | 1 año. |
| Entrega | 3 a 7 días, con instalación incluida. Instalación adicional según medidas. |
| Fotos / video | Solo fotos del proceso por ahora. Sin video. |
| Identidad fiscal | Sin RUC ni razón social publicados. No incluir. |
| Dominio | `espaciovivo.vip` |
| Producción | Hetzner + Dokploy, app `espacio-vivo-web` (`3s8o_EyGpZkyvDICNEHs_`), nixpacks, repo raíz del repo. |
| Redes | Ninguna cuenta propia todavía. `@espaciovivo*` en Instagram está tomado; candidatos: `@espaciovivo.vip`, `@espaciovivo.peru`, `@espaciovivo`. |

### Regla de mensaje (obligatoria)

- **Sí:** “espejos a medida”, “mamparas a medida”, “fabricación a medida”, “fabricado a medida”.
- **No:** “somos los fabricantes”, “fabricación propia”, “nuestra fábrica”.
- Motivo: el modelo es de intermediación. Declarar fabricación propia expone a riesgo de reputación y reclamo.

### Regla de Google Business Profile

- **No crear** GBP de tienda: no hay dirección propia.
- **No usar** el taller de la fábrica asociada para verificar.
- La presencia local se construye con: contenido por distrito, Search Ads geolocalizados, reseñas en la web y redes sociales.

---

## 1. Estado del código

### Ya en producción (commit `e093d17`)

- Teléfono correcto **+51 983 724 711**, centralizado en `storefront-nextjs/src/lib/site.ts`.
- Lima como mercado; Huancayo eliminado.
- Canonical y `title` únicos por producto + JSON-LD `Product` y `BreadcrumbList`.
- `noindex` en checkout, confirmación, favoritos y búsqueda.
- Sitemap con `/catalogo` y `/cotizar`.
- Página `/cotizar` con FAQ + JSON-LD `FAQPage`.
- `/llms.txt` para motores generativos.
- Sello “Fabricado a medida” en tarjetas y fichas.

### Pendiente conocido

- `next.config.js` con `remotePatterns` ajenos (`beadecorperu.com`, `i0.wp.com`, `wikimedia`, `randomuser.me`, `img.kwcdn.com`).
- Imagen `/images/nosotros/nosotros.webp` es de banco de imágenes.
- Íconos sociales del footer apuntan a `#`.
- Títulos de card y ficha mejorables con “desde S/”.

---

## 2. Fases

### Estado de despliegue

- Fase 0, 1, 2 y 3 publicadas en `main` (merge `1b622e4`) y desplegadas en producción.
- Verificado en vivo: 8 rutas nuevas responden 200, sitemap con 45 URLs, robots con bloqueos,
  fichas con "Ficha técnica", "Cotizar por WhatsApp", "Desde S/" y `FAQPage`.
- Sin afirmaciones de "fabricantes" / "fabricación propia" en producción.

### Fase 0 — Técnica ✅ (completada)
Canonical, metadatos, noindex, sitemap, schema, llms.txt, teléfono y mercado.

### Fase 1 — Fundaciones técnicas restantes ✅ (completada)

| # | Tarea | Criterio de aceptación |
|---|---|---|
| 1.1 | Limpiar `next.config.js`: dejar solo Supabase; retirar hosts ajenos. | `npm run build` OK; ninguna imagen rota. |
| 1.2 | Precios “desde”: etiqueta en `ProductCard` y ficha cuando el precio mínimo exista, con sufijo “desde S/”. | Visible en tarjetas con precio; “Consultar precio” cuando no hay. |
| 1.3 | JSON-LD `Organization` en `layout.tsx` + `sameAs` vacío preparado para redes. | Script válido en todas las páginas. |
| 1.4 | `robots.ts`: bloquear `/api/`, `/checkout`, `/order-confirmation`, `/wishlist`, `/search`. | Página `robots.txt` correcta. |

### Fase 2 — Arquitectura de contenido ✅ (completada)

| # | Tarea | Criterio |
|---|---|---|
| 2.1 | Componente `CategoryLanding` reutilizable (hero, beneficios, productos filtrados por categoría, FAQ, CTA WhatsApp, distritos). | 1 componente, 0 duplicación. |
| 2.2 | `/espejos-a-medida-lima` | Title/desc/canonical únicos, H1 con keyword, ≥500 palabras. |
| 2.3 | `/mamparas-de-bano-lima` | Igual. |
| 2.4 | `/estructuras-metalicas-lima` | Igual. |
| 2.5 | `/nosotros` con el relato “diseñamos, fabricamos con taller asociado, instalamos y garantizamos”. | Sin afirmar fábrica propia. |
| 2.6 | `/preguntas-frecuentes` (FAQ completo, JSON-LD). | ≥10 preguntas. |
| 2.7 | `/envios-y-cobertura` (Lima + Perú, 3-7 días). | Texto concreto. |
| 2.8 | `/garantia` (1 año). | Texto concreto. |
| 2.9 | Sitemap actualizado con las nuevas rutas. | 38+ URLs. |

### Fase 3 — Fichas de producto ✅ (completada)

| # | Tarea | Criterio |
|---|---|---|
| 3.1 | Bloque “Ficha técnica” en `ProductOptions`: medidas, material, acabado, garantía 1 año, entrega 3-7 días, instalación. | Visible en todas las fichas. |
| 3.2 | Bloque FAQ por producto (4 preguntas) con `FAQPage` JSON-LD por producto. | Schema válido. |
| 3.3 | CTA secundaria “Cotizar por WhatsApp” en la ficha. | Enlace con mensaje precargado. |

### Fase 4 — GEO (motores generativos)

| # | Tarea | Criterio |
|---|---|---|
| 4.1 | Resumen citable al inicio de cada landing de categoría (2-3 frases con datos: Lima, 3-7 días, 1 año, desde S/). | Presente en las 3 landings. |
| 4.2 | Actualizar `llms.txt` con nuevas URLs. | Completo. |
| 4.3 | Revisar que cada página tenga respuesta directa en los primeros 2 párrafos. | Checklist. |

**Estado:** 4.1 y 4.3 cubiertos por el prop `cantable` de `CategoryLanding`. 4.2 ✅ completado: `llms.txt` ya lista las 3 landings, nosotros, envíos, garantía, FAQ y las fichas.

### Fase 5 — Redes sociales

**Hecho:**
- Página de Facebook **Espacio Vivo** creada (ID `61596919354952`), categoría Mueblería.
- Sitio, teléfono +51 983 724 711 (PE +51), email hola@espaciovivo.vip, horario "no disponible".
- Portada con el logo real (arco + hoja) y presentación con propuesta de valor.
- **No se usó `logo.png` del proyecto**: ese archivo es de la marca anterior "DECO ESTILOS".

**Pendiente / bloqueado:**
- Foto de perfil de Facebook: el menú de acciones no abre de forma fiable por automatización; queda como paso manual de 10 segundos.
- `public/logo.png` sigue siendo el logo antiguo "DECO ESTILOS". Ya no lo referencia ninguna página, pero conviene reemplazar el archivo por el logo nuevo.
- `sameAs` del JSON-LD `Organization` ✅ completado con Instagram y Facebook.

| # | Tarea | Criterio |
|---|---|---|
| 5.1 | Verificar disponibilidad de `@espaciovivo.vip`, `@espaciovivo.peru`, `@espaciovivo`. | ✅ `espaciovivo.vip` libre y registrado. |
| 5.2 | Crear perfil de Instagram y conectar con la página de Facebook. | ✅ Creado y convertido en perfil de empresa. Vincular a la página de Facebook queda pendiente: exige iniciar sesión con la cuenta de Facebook dueña de la página. |
| 5.3 | Completar `sameAs` en JSON-LD `Organization`. | ✅ Instagram + Facebook, verificado en producción. |
| 5.4 | Primer calendario de contenido (4 semanas). | Documento `docs/SOCIAL_CALENDAR.md`. |

**Cuenta de Instagram (3 dic 2026):**
- Handle `@espaciovivo.vip`, nombre "Espacio Vivo", categoría "Artículos para el hogar", perfil de empresa.
- Correo de registro: `contacto@espaciovivo.vip` (reenvío en Porkbun a `incatron4@gmail.com`).
- Bio publicada con cobertura, plazo, garantía y `wa.me/51983724711`.
- Foto de perfil: logo nuevo (arco + hoja), convertido desde `public/favicon.svg`.
- El campo "Sitio web" del perfil solo se puede editar desde la app móvil de Instagram.

### Fase 6 — Analítica y Search Console

**Hecho:**
- Propiedad **`espaciovivo.vip` verificada** en Google Search Console con la cuenta `incatron4@gmail.com`.
- Verificación triple: registro TXT en Porkbun, meta etiqueta y archivo HTML en el sitio.
- `sitemap.xml` enviado (45 URLs). El estado mostrará "No se ha podido obtener" hasta que Google lo procese.
- DNS del dominio gestionado en **Porkbun** (no en Cloudflare).

| # | Tarea | Criterio |
|---|---|---|
| 6.1 | Verificación DNS en Google Search Console. | ✅ Propiedad verificada. |
| 6.2 | Enviar sitemap. | ✅ Enviado el 27 nov 2026. |
| 6.3 | GA4 con eventos `whatsapp_click`, `phone_click`, `cotizar_submit`. | Pendiente: requiere crear la propiedad GA4. |

#### Lectura real de los avisos de Search Console (3 dic 2026)

Los 6 correos de `sc-noreply@google.com` llegaron a `incatron4@gmail.com` el 27–29 nov.
Diagnóstico con evidencia de la UI de GSC:

| Aviso | URLs | Qué era | Acción |
|---|---|---|---|
| 3 problemas de `Fragmentos de productos` | 4 de 27 | Las 4 piezas sin precio emitían `Product` sin `offers`/`review`/`aggregateRating` (crítico). | ✅ Esas 4 emiten `Service`. Las 23 con precio mantienen `Product`. |
| 3 problemas de `Fichas de comerciantes` | 4 | Faltaba `image` (crítico) y `shippingDetails` + `hasMerchantReturnPolicy` (mejoras). | ✅ Agregados al `Offer`. |
| `Bloqueada por robots.txt` | 5 | `/api/`, `/checkout`, `/order-confirmation`, `/wishlist`, `/search`. Es intencional. | Sin acción: son rutas funcionales. |
| `Descubierta: actualmente sin indexar` | 15 | **Causa raíz: las 6 páginas nuevas no tenían un solo enlace interno.** Solo existían en el sitemap. | ✅ Footer enlaza landings + info y el home tiene bloque de especialidades. |
| `Rastreada: actualmente sin indexar` | 10 | 9 fuentes `.woff2` y `/favicon.ico`. Ruido de assets estáticos. | Sin acción. |
| `Mejora la presencia` + bienvenida | — | Onboarding de la propiedad. | Informativo. |

**No se agregó `aggregateRating` ni `review`**: son mejoras no críticas y no hay reseñas reales verificables. Inventarlas viola las políticas de Google y arriesga una acción manual.

**Verificación en producción (3 dic 2026):** se recorrieron los 35 productos del sitemap contra el HTML servido: 31 emiten `Product` con `offers` + `image` + `shippingDetails` + `hasMerchantReturnPolicy`, y 4 emiten `Service`. 0 fallas.

**Correo de marca:** se creó el reenvío `contacto@espaciovivo.vip → incatron4@gmail.com` en Porkbun (el `hola@` existente sigue yendo a `incatron@gmail.com`).

### Fase 7 — Ads y captación (después de las anteriores)

Search Ads geolocalizados por distrito, retargeting y medición de costo por lead de WhatsApp.

---

## 3. Protocolo de trabajo Sol ↔ Luna

1. Sol define la tarea, su alcance exacto y los criterios de aceptación.
2. Sol entrega el worktree `/Users/jesuco1203_1/.local/share/opencode/worktree/c92ba6/seo-fase0`.
3. Luna implementa en la rama `seo-fase0`, hace commits estables (un commit por tarea).
4. Luna reporta a Sol: tarea, SHA, evidencia (`npm run build`, no errores de `tsc`) y limitaciones.
5. Sol audita el diff y valida con build.
6. Sol publica solo con autorización vigente del usuario.

**Regla:** un solo escritor por worktree. Mientras Luna trabaja, Sol no edita ese checkout.

---

## 4. Defectos conocidos que no forman parte de la Fase 1

- Carrito local sin persistencia entre navegadores.
- Checkout sin pasarela de pago real (crea pedido “pending” sin cobro).
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` embebida en el bundle (es normal en Supabase, pero revisar RLS).