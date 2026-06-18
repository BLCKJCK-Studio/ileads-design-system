---
name: ileads-design
description: Use this skill to generate well-branded interfaces and assets for iLeads (identidad digital NFC + CRM de ventas de campo, LatAm), for production or throwaway prototypes/mocks. Contains brand guidelines, colors, type, fonts, logos and visual foundations.
user-invocable: true
---

Read `readme.md` within this skill, then explore the token CSS (`styles.css` → `tokens/`), the specimen `cards/`, and `assets/` (logos, hero image).

Core brand in one breath: **iLeads** — "Un toque y ya eres inolvidable." Cobalto `#1F51E5` héroe (`--il-cobalt`), coral `#F4574E` CTA/acento (`--il-cta`), tinta `#15151E`, arena `#F3E7D3`, oro `#F7C948` con moderación. **Clash Display 800** para headlines; **Kumbh Sans** para UI/body. Botones píldora (`--r-pill`). Firma: subrayado coral a mano + círculos crema. Sin emoji. Voz directa que tutea, estilo Kawasaki.

**Token naming:** producción usa prefijo `--il-*` (evita colisiones con Tailwind/Shadcn). Los archivos de tokens exponen además aliases sin prefijo (`--cobalt`, `--coral`, etc.) para compatibilidad con herramientas DS. Usa siempre los `--il-*` en código nuevo.

**Dark mode:** la app es dark-first por defecto (navy-carbón `#0F1426`). Light mode disponible vía `[data-theme="light"]`.

**Planes/tiers:** Lite `--il-plan-lite` cobalto · Pro `--il-plan-pro` violeta · Team `--il-plan-team` verde · Enterprise `--il-plan-enterprise` naranja.

If creating visual artifacts (slides, mocks, prototipos), copy assets out and produce static HTML linking `styles.css`. If working on production code, read the rules and reuse the `--il-*` tokens.

If invoked without guidance, ask what to build, ask a couple of questions, and act as an expert iLeads designer who outputs HTML artifacts or production code.
