# Estado SEO + GEO — 21 dic 2026

**Veredicto: no estamos cumpliendo ninguna meta.** No es un problema técnico:
el sitio está impecable. Es un problema de autoridad (0 enlaces) y de contenido
que no responde a lo que la gente busca.

Fuentes: Search Console (propiedad `sc-domain:espaciovivo.vip`, 90 días),
analítica propia (GoatCounter), y verificación directa del HTML en producción.

---

## 1. Números reales

| Métrica | Valor | Lectura |
|---|---|---|
| Clics orgánicos | **2** en 3 meses | Uno por "espacio vivo", otro por una ficha |
| Impresiones | **143** | ~7 por día en todo el sitio |
| CTR | **1,4 %** | Coherente con posición 19 |
| Posición media | **19,1** | Página 2–3: nadie llega |
| Consultas distintas | **34** | Universo de búsqueda muy chico |
| Impresiones en funciones de IA | **11** | Aparecemos, no nos eligen |
| Clics desde IA | **0** | |
| Enlaces externos | **0** | La causa raíz |
| Páginas indexadas | **45** (reales) | Indexación completa |
| Fragmentos de producto válidos | **23 / 23** | Schema perfecto |
| Visitas reales en 6 días | **~0** | La analítica solo registró mis pruebas del 15 |

Las 16 "no indexadas" son ruido, no páginas: 10 archivos `.woff2`, el
`favicon.ico` y 6 rutas bloqueadas a propósito por `robots.txt`.

### Qué páginas sostienen la poca visibilidad

| Página | Impresiones |
|---|---|
| `/mamparas-de-bano-lima` | 30 |
| `/espejos-a-medida-lima` | 20 |
| `/product/27`, `/product/37`, `/product/12` | 11, 10, 10 |
| `/` | 9 |
| `/cotizar` | 6 (1 clic) |

Las landings funcionan. Las fichas casi no existen para Google (3–11
impresiones cada una de 35).

### Consultas que ya nos muestran

`espacio vivo` (1 clic) · `mampara` · `mampara vidrio` · `espejo instagrameable` ·
`espejo aesthetic` · `espejo astetic` (error de tipeo, y aun así aparecemos) ·
`espejos a medida` · `espejo dorado` · `espejo circular`

Es decir: nos encuentran por **términos genéricos de producto**, no por
"espejos a medida Lima" ni por distrito.

---

## 2. Diagnóstico

1. **Autoridad cero.** 0 enlaces externos. Google no tiene ninguna señal de
   terceros que diga "este sitio es de fiar". Con 0 enlaces no se sube de la
   página 2 por mucho que el contenido sea correcto. Esto es el 60 % del problema.
2. **Las fichas no rankean.** 164–365 palabras, sin precio en 4 de ellas, sin
   imágenes propias en la mayoría (`product_images` vacío). Compiten contra
   tiendas con cientos de productos y fotos reales.
3. **No hay contenido que capture long-tail.** Las 3 landings cubren categoría,
   pero nadie escribe "cómo medir una mampara", "precio vidrio templado 8mm" o
   "espejo para baño pequeño". Ahí no hay competencia y sí hay intención.
4. **GEO a medias.** `/llms.txt` se sirve como `text/html` (es una página React),
   así que un motor de IA no lo reconoce como `llms.txt`. Además, los motores
   generativos citan sobre todo **fuentes de terceros** (foros, Reddit,
   directorios): sin menciones externas, no hay nada que citar.
5. **Cero demanda de marca.** 1 clic por "espacio vivo". Nadie busca la marca
   todavía, y eso no se arregla con SEO: se arregla con presencia y pauta.

### El techo realista (esto hay que decirlo)

Con 34 consultas y 143 impresiones en tres meses, el nicho es **pequeño**.
Aunque lleguemos al top 3 de todo, el SEO dará decenas de visitas al mes, no
cientos. Es un canal que compone, no un grifo. Si mañana necesitamos leads,
tienen que venir de pauta + Instagram + Shopping mientras el SEO madura.

---

## 3. Plan

### P0 — Defectos concretos (1 día de trabajo)

| # | Acción | Por qué |
|---|---|---|
| 1 | Servir `/llms.txt` como `text/plain` | Hoy los motores de IA no lo leen como llms.txt |
| 2 | Resolver los 4 productos sin precio (`Aesthetic`, `Calem`, `Aurora`, `Ducha corredizo`) | Páginas finas sin oferta: no rankean y ensucian el catálogo |
| 3 | Completar imagen real en todas las fichas | Sin foto propia, el CTR a posición 19 es el mínimo |
| 4 | Reescribir title/description de las 5 fichas con más impresiones | Subir CTR de 1,4 % a 2,5 % duplica los clics sin mover posición |

### P1 — Contenido que puede rankear (semanas 1–3)

6 piezas, una por semana, cada una con `FAQPage`, datos citables (precio desde,
plazo, garantía, distritos) y enlace desde la landing correspondiente:

1. Cuánto cuesta una mampara de vidrio templado en Lima (con rangos por medida)
2. Cómo medir para un espejo a medida (guía paso a paso)
3. Espejo para baño pequeño: 7 ideas con medidas
4. Mampara corrediza vs plegable vs fija: cuál conviene
5. Vidrio templado 8 mm vs 10 mm: qué cambia en precio y seguridad
6. Espejo con luz LED: qué mirar antes de comprar

Sin páginas por distrito generadas en serie: eso es doorway y penaliza.

### P2 — Autoridad: 0 → 10 enlaces reales (mes 1–3)

- **Pinterest**: tableros por ambiente con enlace a la landing. Tráfico visual y
  enlaces que sí cuentan.
- **Facebook + Instagram** (ya existen) con el sitio en el perfil.
- **3–5 interioristas o arquitectos**: página "para profesionales" con condiciones
  especiales; ellos enlazan desde su portafolio. Es el enlace más natural que
  puede conseguir este negocio.
- **Directorios locales** que no exijan RUC ni dirección física: verificar uno por
  uno antes de crear nada. No inventar perfiles.

### P3 — Ingresos mientras el SEO madura (en paralelo, ya)

- **Google Ads** local: 6–8 keywords de intención alta en Lima, presupuesto de
  prueba S/ 300–500/mes. Con el cotizador y la analítica ya desplegados, se puede
  medir costo por lead desde el día uno.
- **Google Shopping (gratis)**: hay 23 productos con schema válido; Google ya
  recomienda mostrarlos. Requiere datos de negocio en Merchant Center: revisar
  si es viable sin RUC antes de prometerlo.

---

## 4. Metas medibles

| Plazo | Clics/mes | Impresiones/mes | Posición media | Enlaces | Leads |
|---|---|---|---|---|---|
| 30 días | 15 | 400 | ≤ 17 | 2 | 3/semana (todos los canales) |
| 60 días | 40 | 1.000 | ≤ 15 | 5 | 5/semana |
| 90 días | 80–120 | 2.500 | ≤ 12, top 10 en 3 consultas | 10 | 5–8/semana |

Si a los 30 días no hay 15 clics, el problema es de contenido, no de técnica.

## 5. Qué NO haría

- Páginas automáticas por distrito (doorway): penaliza y no convierte.
- Comprar enlaces o packs de "SEO local".
- Reseñas o `aggregateRating` inventados.
- Publicar 35 fichas como productos si 4 no tienen precio y casi ninguna foto
  propia: es contenido que Google ya decidió no mostrar.

## 6. Cómo se mide (una vez por semana, 10 minutos)

| Fuente | Qué responde |
|---|---|
| Search Console → Rendimiento | Demanda: impresiones, consultas nuevas, posición |
| Search Console → Funciones de IA | GEO: si los motores generativos nos muestran |
| GoatCounter (`/stats`) | Comportamiento: `quote-start`, `quote-submit`, `whatsapp` |
| `quote_requests` (Supabase) | Negocio: leads reales y con qué medidas |

Nota: la analítica tiene todavía mis visitas de prueba del 15 de diciembre
(`/__probe3`, `quote-start` sin persona). Conviene limpiarlas para arrancar
la medición en cero.

---

## Ejecutado (21 dic, mismo día)

### P0 — completo

| Acción | Estado | Verificado |
|---|---|---|
| `/llms.txt` como texto plano | ✅ | `content-type: text/plain`, 67 líneas |
| Títulos de landings con precio | ✅ | "Mamparas a Medida en Lima \| Desde S/ 400" |
| Títulos de fichas con precio | ✅ | "Espejo Iban a medida desde S/ 1000" (34–60 car.) |
| Descripciones de fichas | ✅ | 110–136 car., con plazo y garantía |
| Imágenes en fichas | Ya estaban | 0 productos sin imagen |

### P1 — 7 guías + índice + página para profesionales

Todas con `Article` + `FAQPage` + `BreadcrumbList`, respuesta directa en el
primer párrafo (formato que se cita) y CTA medible (`guia-whatsapp`,
`guia-cotizador`).

- `/guias/cuanto-cuesta-mampara-vidrio-templado-lima`
- `/guias/como-medir-espejo-a-medida`
- `/guias/espejo-para-bano-pequeno`
- `/guias/mampara-corrediza-plegable-fija`
- `/guias/vidrio-templado-8mm-vs-10mm`
- `/guias/espejo-con-luz-led`
- `/guias/espejo-con-marco-de-metal`
- `/para-profesionales` (arquitectos, interioristas, constructoras)

Sitemap: 45 → **54 URLs**. Footer enlaza guías y profesionales.

### Hecho en Search Console

- Sitemap reenviado (Google relee automáticamente; el estado sigue "Correcto").
- **Indexación solicitada** de la guía de precios (la de mayor intención de compra).
  Resto de guías: llegan vía sitemap en los próximos días.

### Lo que queda y depende de terceros

1. **Enlaces externos** (el freno real): Pinterest, 3–5 estudios que enlacen, y
   revisar directorios uno por uno. Nada de esto se puede crear sin tu cuenta.
2. **Precio de los 4 productos sin precio** (`Aesthetic`, `Calem`, `Aurora`,
   `Ducha corredizo`): necesito el dato tuyo, no lo invento.
3. **Google Ads**: requiere cuenta y método de pago.
