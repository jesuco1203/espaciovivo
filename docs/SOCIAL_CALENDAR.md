# Cronograma social — Espacio Vivo

Cuenta: **@espaciovivo.vip** (Instagram, perfil de empresa) · Página de Facebook `Espacio Vivo` (ID `61596919354952`).
Objetivo único: **que la persona pase a WhatsApp**. Los seguidores son consecuencia, no la meta.
WhatsApp en todo: **+51 983 724 711** · CTA: "Cotiza tus medidas por WhatsApp".

---

## 1. Estado actual (4 dic 2026)

Parrilla inicial ya publicada, 6 piezas:

| # | Pieza | Pilar |
|---|---|---|
| 1 | Espejo Aurora LED (S/ 789) | Producto |
| 2 | Mampara Fija Minimalista (S/ 900) | Producto |
| 3 | Espejo Oval Gold (S/ 660) | Producto |
| 4 | Espejo Studio Black (S/ 650) | Producto |
| 5 | Cómo medir tu espejo en 3 pasos | Educativo |
| 6 | Plegable, corrediza o fija: cuál conviene | Educativo |

Las piezas se generan con `scripts/social-post.py` a partir de fotos reales del catálogo. No se usan imágenes de producto generadas con IA: la foto tiene que ser la pieza real.

---

## 2. Cadencia semanal (a partir del 7 dic 2026)

**4 publicaciones por semana fijas.** Más que eso no se sostiene con una sola persona y baja la calidad.

| Día | Formato | Pilar | Por qué ese día |
|---|---|---|---|
| **Lunes** | Carrusel 3–4 fotos | Producto | Arranque de semana, la gente planifica compras |
| **Miércoles** | Placa educativa | Educación | Es lo que más se guarda y se comparte |
| **Viernes** | Foto única o antes/después | Prueba social | Viernes y sábado hay más intención de cotizar |
| **Domingo** | Story fija + 1 post de distrito | Distrito / presencia | Domingo se navega sin prisa |

**Stories: todos los días.** 1–2 al día, aunque sea repostear un post o una encuesta. Cuestan 2 minutos y son lo que más acerca a WhatsApp.

### Reparto de contenido por mes

- 40% producto (una pieza real con su precio "Desde S/")
- 30% educativo (cómo medir, qué vidrio, cómo cuidar el espejo, qué pasa si el muro no está a plomo)
- 20% prueba social (instalación, antes/después, captura de mensaje de cliente con permiso)
- 10% distrito (contenido local: "instalamos en San Borja")

Si un mes se va todo a producto, el alcance cae. Google y Meta premian lo que la gente guarda, no lo que solo mira.

---

## 3. Calendario del primer mes

| Semana | Lunes (producto) | Miércoles (educativo) | Viernes (prueba social) | Domingo (distrito) |
|---|---|---|---|---|
| **8–14 dic** | Exhibidor de Vinos (S/ 3,800) | "Cómo elegir el vidrio de tu mampara: 8 mm vs 10 mm" | Antes/después de una instalación real | "Instalamos en Miraflores" |
| **15–21 dic** | Mural Panorámico Wall Reflect (S/ 1,440) | "Qué hacer si tu pared no está a plomo" | Foto de detalle: herraje y borde | "Instalamos en San Isidro" |
| **22–28 dic** | Espejo Umbral (S/ 450) | "Espejos con LED: qué necesitas en el muro" | Captura de WhatsApp de un cliente | "Instalamos en La Molina" |
| **29 dic–4 ene** | Espejo Curve Black (S/ 530) | "Cómo limpiar un espejo sin rayarlo" | Recuento del año / proceso del taller | "Instalamos en Surco" |

**Regla del distrito:** solo se publica si hay una instalación real en ese distrito. Si no hay, no se inventa. El copy de distrito sin prueba se nota y quema la marca.

---

## 4. Estructura de cada publicación

### Gancho (primera línea)
Es lo único que se ve antes del "más". Tiene que funcionar sin la foto.

- Producto: un beneficio concreto, no el nombre de la pieza.
  - Bien: "Menos perfilería, más luz."
  - Mal: "Nuevo espejo disponible."
- Educativo: una promesa de utilidad.
  - "Antes de pedir un espejo a medida necesitas tres datos."
- Prueba social: el resultado.
  - "El baño era oscuro. La mampara fija lo cambió sin obra."

### Cuerpo
2–4 líneas. Qué es, para qué espacio sirve, qué incluye. Sin adjetivos vacíos.

### Cierre (siempre igual)
```
✓ Entrega 3-7 días
✓ Instalación en Lima
✓ Garantía 1 año

Cotiza tus medidas por WhatsApp: +51 983 724 711
```

### Hashtags
5–8, rotando. Base fija:
`#espejosalamedida #espejoslima #mamparaslima #vidriotemplado #decoracionlima`
Y por distrito, dos del mes: `#miraflores #sanisidro #sanborja #lamolina #surco #barranco #magdalena #jesusmaria #sanmiguel`.

No usar hashtags gigantes sin relación (`#love`, `#instagood`): traen bots y ensucian la señal.

---

## 5. Ideas de contenido que no son producto

Estas son las que hacen crecer la cuenta. Se pueden sacar sin comprar nada:

1. **Cómo medir** (ancho, alto, altura de ojos, punto de luz). Ya publicada.
2. **8 mm vs 10 mm**: cuándo cada uno.
3. **Pared no a plomo**: qué se hace y por qué encarece.
4. **Antes/después** de una instalación.
5. **Errores al comprar un espejo**: tamaño, altura, luz.
6. **Cómo limpiar un espejo** sin rayarlo (agua + microfibra, nunca alcohol).
7. **Espejo en espacio pequeño**: qué formato amplía sin recargar.
8. **Qué incluye la cotización** (medición, fabricación a medida, instalación, garantía).
9. **Preguntas frecuentes** respondidas en placa (una por placa).
10. **Proceso**: corte, pulido, marco, embalaje. Fotos del taller asociado, sin decir que es propio.

---

## 6. Cómo producir una pieza

```bash
# Producto (foto real del catálogo, 1080x1080)
python3 scripts/social-post.py producto <id> <foto> "<nombre>" "<categoria>" "Desde S/ <precio>" salida.png

# Placa educativa
python3 scripts/social-post.py tip "<titulo>" "<bajada>" salida.png
```

Reglas de la pieza:
- Foto real, nunca generada.
- "Desde S/ X" solo si el producto tiene precio cargado.
- Sello "Fabricado a medida · Garantía 1 año" siempre.
- Handle `@espaciovivo.vip` siempre.

---

## 7. Qué medir cada semana (10 minutos, domingo)

| Métrica | Dónde | Qué indica |
|---|---|---|
| Guardados | Instagram → estadísticas | El contenido sirve, no solo gusta |
| Compartidos | estadísticas | Se lo mandan a alguien → intención |
| Clics al enlace de la bio | estadísticas del perfil | Puente real a WhatsApp |
| Conversaciones nuevas de WhatsApp | manual | La única métrica que paga |

**Regla de decisión:** si una pieza supera 2× el promedio de guardados, se repite el formato con otro producto. Si un formato no llega a la mitad del promedio en 3 intentos, se retira.

---

## 8. Lo que no se hace

- No escribir "somos fabricantes", "fábrica propia" ni "nuestro taller". El modelo es captación para un taller asociado.
- No publicar dirección física, RUC ni razón social.
- No inventar reseñas, premios ni "más de X clientes".
- No prometer envío gratis.
- No publicar precio sin el "Desde": todo se fabrica a medida.
- No subir una foto que no sea de una pieza real.

---

## 9. Pendiente para que esto funcione

1. **Fotos del proceso** (medición, corte, marco, instalación). Sin ellas, el pilar de prueba social no existe y el calendario se queda en 3 de 4 publicaciones por semana.
2. **Vincular la página de Facebook** al perfil de empresa (requiere sesión con la cuenta dueña de la página).
3. **Campo "Sitio web"** del perfil: solo se edita desde la app móvil.
4. **Primer antes/después** con permiso escrito del cliente.
