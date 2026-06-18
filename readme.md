# iLeads · Design System

**iLeads** es una plataforma de **identidad digital (tarjeta NFC → perfil digital, sin app) + CRM de ventas de campo** para Latinoamérica. Un toque convierte cada apretón de manos en un lead capturado, puntuado y con seguimiento en marcha.

Mantra de marca: **"Un toque y ya eres inolvidable."** / **"Toca. Captura. Cierra."**

---

## Índice / manifiesto

- `styles.css` — entrada global (solo `@import`). Enlaza este archivo.
- `tokens/colors.css` — paleta de marca + modo oscuro/claro + tier colors.
- `tokens/typography.css` — stack de fuentes, type scale, weights.
- `tokens/spacing.css` — escala de espacio, radios, sombras, layout chrome.
- `tokens/motion.css` — easings, durations, keyframes, clases helper.
- `cards/` — specimen cards (Colors, Type, Spacing, Components, Brand).
- `assets/` — logos (`logo-ileads-color.svg`, `logo-ileads-blanco.svg`) e imagen hero.
- `components/core/` — primitivos React (Button, Badge, ScoreBadge, PlanCard…).
- `SKILL.md` — skill para Claude Code / Claude Design.

---

## CONTENT FUNDAMENTALS

- **Voz:** directa, confiada, cálida-profesional. Tutea al lector ("tú", "tu equipo"). Estilo Guy Kawasaki: una idea por bloque, frases cortas con punch.
- **Estructura persuasiva:** espejo del dolor → promesa → producto → prueba/precio → cierre. Verbos en imperativo ("Acercas. Te ven. Te quedas." / "Deja de adivinar a quién llamar.").
- **Promesas firma (verbatim):** "Un toque y ya eres inolvidable." · "Cada apretón de manos, convertido en dato." · "El futuro no se reparte en papel." · "Sabes a quién llamar. Y sabes por qué. Sin caja negra." · "El mapa de dónde ganas, no de dónde estuviste."
- **Números como historia:** cifras grandes, tabulares; embudos y barras cuentan la fuga.
- **Casing:** Sentence case en titulares; UPPERCASE solo en eyebrows/overlines (tracking amplio). Sin emoji. Acentos y ñ correctos (español LatAm).
- **No decir:** "captura offline / sin señal" — se retiró del mapa de valor. No usar en mensajería nueva.

---

## VISUAL FOUNDATIONS

### Color
Cobalto `#1F51E5` (`--il-cobalt`) es el héroe — bloques a sangre completa. Coral `#F4574E` (`--il-cta`) para CTA y acentos. Tinta `#15151E` para texto/fondos oscuros. Arena `#F3E7D3` para formas geométricas decorativas. Oro `#F7C948` micro-acento con moderación.

**Tiers:** Lite `--il-plan-lite` cobalto · Pro `--il-plan-pro` violeta · Team `--il-plan-team` verde · Enterprise `--il-plan-enterprise` naranja.

### Token naming
Producción usa prefijo **`--il-*`** en todos los tokens para evitar colisiones con Tailwind y Shadcn/UI (e.g. `--il-cobalt`, `--il-surface-2`, `--il-font-display`). Los archivos exponen también aliases sin prefijo (`--cobalt`, `--coral`…) para compatibilidad con herramientas de DS. Usa `--il-*` en código nuevo.

### Dark mode
La app es **dark-first por defecto**: `:root` define el modo oscuro (navy-carbón `#0F1426` con subtono cobalto). Light mode vía `[data-theme="light"]`. La preferencia del sistema se respeta con `@media (prefers-color-scheme: light)`. **Zona B (perfil público):** `.il-profile-root` re-mapea tokens al tema del propio perfil del usuario — el dark/light del chrome no se filtra ahí.

### Tipografía
- **Display / Headlines:** **Clash Display** 800, tracking `-0.045em`. Self-hosted en `/public/fonts/ClashDisplay-Variable.woff2`. Fallback: Space Grotesk.
- **UI / Body:** **Kumbh Sans** (Google Fonts), weights 400–800. Token: `--il-font-body`.
- **Data / Mono:** **JetBrains Mono** (Google Fonts). Token: `--il-font-mono`.

### Fondos
Ritmo de bloques sólidos — cobalto a sangre (héroe/cierre), tinta (problema/dato), claro y crema. Sin gradientes morados genéricos.

### Firma visual
Subrayado coral **dibujado a mano** bajo palabras clave del titular. **Círculos crema** asomando desde esquinas. Hairline degradado cobalto→coral en bordes de tarjetas destacadas.

### Botones
Tipo **píldora** (`--r-pill: 999px`). Primario coral (`--il-cta`) con sombra de color; cobalto sólido (`--il-brand`); ghost outline; soft (fondo tint cobalto). Hover: `translateY(-2px)` + sombra; active: `scale(.97)`.

### Tarjetas
Radio `--il-card-radius: 16px`, borde sutil `--il-border`, sombra difusa `--il-card-shadow`. Hover lift −2/−4px.

### Motion
Sutil, nivel iOS. Entrada `il-fade-up` con `--ease-out`, ~350ms. Switches con `--ease-spring`. Respeta `prefers-reduced-motion`. Sin loops decorativos infinitos.

---

## ICONOGRAPHY

- Iconos **SVG line-art** inline, stroke ~1.8–1.9, `round` linecap/linejoin, sin relleno. Familia tipo Lucide/Feather. **Nunca emoji** como icono.
- Logo: wordmark "iLeads" (con ®). Color sobre fondos claros; blanco sobre cobalto/tinta. Recoloreable vía `fill: currentColor`.
- Tiles de icono: cuadrado redondeado (radio ~13–16px) con fondo `*-tint` y el icono en el color pleno.

---

## Componentes (`components/core/`)

Primitivos React reutilizables, cada uno con `.jsx` + `.d.ts` + `.prompt.md`. Stylan vía `--il-*` custom properties. Sin CSS-in-JS, sin npm.

- **Button** — píldora; variantes primary (coral) · cobalt · ghost · soft.
- **Badge** — chip de tinte; tonos cobalt/coral/green/gold/neutral.
- **ScoreBadge** — gauge de score por temperatura (firma del CRM).
- **PlanCard** — tarjeta de licencia con color por tier.
- **Switch** — toggle iOS, on = cobalto.
- **Input** — campo de texto con foco cobalto.
- **Avatar** — circular; foto o iniciales con degradado.

---

## CAVEATS

- Foundations + tokens + specimen cards + componentes core listos. Pendiente: más primitivos (Select, Tabs, Tooltip) y UI kits de pantalla completa.
- Los component cards montan el `_ds_bundle.js` que solo existe tras compilar en un proyecto tipo Design System.
- Fuente **Kumbh Sans** vía Google Fonts; para self-hosting añadir los `.woff2`.
- **Clash Display** requiere `public/fonts/ClashDisplay-Variable.woff2` (Fontshare). Sin el archivo, el `@font-face` cae a Space Grotesk.
