# SPL Engenharia — Design System

SPL Engenharia is a Brazilian construtora / incorporadora (real-estate developer) working in the
Campinas region of São Paulo — Paulínia, Campinas, Sumaré. It builds and sells residential
empreendimentos, and its brand promise is explicitly relational rather than architectural:
**"Respeito pela sua história."**

The brand platform, from the brand book:

- **Why** — "Acreditamos que fazer o bem é a melhor forma de impactar o futuro."
- **How** — "Respeitando muito a história dos nossos clientes, pensamos em projetos que entregam a melhor qualidade possível."
- **What** — "Produtos e serviços imobiliários nos quais você pode confiar."
- **Archetype** — *Cara Comum* (the Everyman): democratic, simple and direct, hard-working, solid, good company. Not elite, not aspirational-luxury.
- **Attributes** — Bem humorada · Do bem · Pé no chão · Comprometida.
- **Plataforma do respeito** — Respeito pela sua história (promise) · Respeito pelas pessoas (culture) · Respeito pela sua conquista (product & delivery).

## Sources given to me

| Source | Status |
|---|---|
| `spl_brandbook_v2.pdf` (58pp, Portuguese) | Read in full. Text extracted to `research/brandbook-text.md`. Page renders could not be produced in this environment, so all layout guidance below comes from the brand book's text plus the supplied artwork. |
| `logo_SPL.svg`, `logo_SPL.pdf`, `LOGO ORIGINAL.png`, `LOGO Variação 1.png`, `LOGO Variação 2.png` | Copied into `assets/` and re-cut into the approved colour variants. |
| `Bumerang.svg`, `Bumerang-azul-claro.png` | Copied into `assets/`. The PNG is a 2×2 brand-pattern tile in azul claro / azul escuro. |
| `logo_SPL.ai`, `logo_SPL-branco.ai` | **Never arrived in the project** — not available to me. |
| Website, portal or app code · Figma files | **None provided.** No codebase and no Figma link were given, so no component inventory could be imported. See "Where this system is inferred". |

Typefaces named by the brand team: **Host Grotesk** (the brand book's family) and **Ridley Grotesk**.
No font binaries were supplied — see FONTS below.

## Index

| Path | What it is |
|---|---|
| `styles.css` | The single global entry point. `@import`s everything below. Consumers link only this. |
| `tokens/` | `fonts.css` `colors.css` `typography.css` `spacing.css` `shape.css` `elevation.css` `motion.css` `base.css` |
| `assets/` | Logo lockups and icon in every approved colour, the bumerangue shapes, the original supplied artwork, `icons/` (45 outline SVGs). |
| `components/brand/` | `Logo` `Boomerang` `BoomerangMask` (+ `boomerangPaths.js`, path data lifted from the official SVG) |
| `components/core/` | `Icon` `Button` `IconButton` `Tag` `Card` `StatBlock` `SectionHeading` |
| `components/forms/` | `Input` `Select` `Checkbox` `Radio` `Switch` `SearchBar` |
| `components/navigation/` | `NavBar` `Tabs` `SidebarNav` `Breadcrumb` `Footer` |
| `components/feedback/` | `Dialog` `Toast` `ProgressBar` |
| `components/real-estate/` | `PropertyCard` `ObraTimeline` |
| `ui_kits/website/` | Marketing site recreation — home, nossos imóveis, empreendimento, institucional. |
| `ui_kits/portal/` | Portal do cliente — login, meu imóvel, pagamentos, documentos. |
| `slides/` | Seven institutional slide layouts at 1280×720. |
| `templates_social/` | Feed post (manifesto), feed post (lançamento), story (obra). |
| `templates_print/` | Commercial proposal cover + content page. |
| `guidelines/` | 24 foundation specimen cards (Colors · Type · Spacing · Brand). |
| `research/brandbook-text.md` | Full extracted brand-book text, in Portuguese, for reference. |

---

## CONTENT FUNDAMENTALS

**Language is Brazilian Portuguese, always.** Even UI chrome. Don't mix English words in.

**Voice: first-person plural, spoken out loud.** The brand talks as *a gente* (colloquial "we"),
not *nós*, and never as an institution in the third person. It addresses the reader as *você*.

- "A gente sempre diz que é o movimento que transforma."
- "A gente tem um compromisso com quem confia na gente."
- "Foi assim que chegamos até aqui e não vamos abrir mão disso."
- "Nada de cara fechada por aqui: sempre sorrindo."

**Register: warm, plain, unpretentious — "pé no chão".** Short declarative sentences. Everyday
words over technical ones. The brand book explicitly warns against sounding corporate, sterile or
distant. Humour is allowed; sarcasm and hype are not. No exclamation marks stacking, no
"revolucionário", no "excelência", no luxury-market vocabulary.

**Sentence casing everywhere.** Titles are sentence case with a full stop: "Respeito pela sua
história." The only uppercase is the eyebrow/label style (12px, .16em tracking) — an echo of
"ENGENHARIA" in the lockup. Never ALL-CAPS a whole headline or a button label.

**The headline device.** Big statements are split so the last one or two words carry the meaning,
switch to **azul claro**, and close with a **period**: "O movimento que **transforma.**" ·
"Seriedade não tem nada a ver com **falta de sorriso.**" · "Respeito pela sua **história.**"
This is the single most recognisable copy pattern in the brand — use it once per view, not on
every heading. It is implemented as `SectionHeading`'s `accent` prop and `.spl-accent-word`.

**Concrete abbreviations in product data.** "2 Dorms." · "58 m²" · "1 Vaga" · "Paulínia · SP".
Mid-dot `·` is the standard separator for metadata runs.

**No emoji. Anywhere.** Not in UI, not in social copy. The icon system does that job.

**Vocabulary set:** empreendimento (not "produto"), imóvel, lançamento, em obras, entregue,
obra / andamento da obra, portal do cliente, consultor (not "vendedor"), boleto, parcela,
entrega prevista, faça parte, institucional.

---

## VISUAL FOUNDATIONS

**Palette — a strict three-tier hierarchy** (Brandbook 03). Tier order is not decorative; it
governs how much surface each colour may occupy.

- *Principais* (structure, most of every layout): **SPL Azul Médio `#00196A`**, **SPL Cinza Claro `#E5E5E5`**, **Branco `#FFFFFF`**.
- *Destaque & contraste* (points of light only): **SPL Azul Claro `#149CD8`**, **SPL Goiaba `#FF6E5A`**.
- *Apoio* (depth, rules, dividers): **SPL Azul Escuro `#000D35`**, **SPL Cinza Escuro `#B1B1B1`**, **SPL Cinza Médio `#D0D0D0`**.

Rules: maximum contrast always; azul claro is the default accent, goiaba is the rarest colour in
the system (one moment per piece); never tint or shade the brand colours. The `--spl-*-06/-12`
alphas in `tokens/colors.css` exist only for UI wash states.
*Note:* the supplied logo PNGs were exported at `#011B71`, a hair off the brand book's `#00196A`.
The brand book wins; tokens use `#00196A`.

**Type — Host Grotesk, one family, hierarchy by contrast.** Geometric enough for a construtora,
with extended axes that keep it human. Weights 300–800 plus italics. The brand book's core
typographic rule is *contrast*: pair Extrabold display with Light support text and a big size jump.
Adjacent weights (600 next to 500) or near-equal sizes are explicitly wrong. Display: 800,
line-height .96, tracking -.03em. Body: 300–400, line-height 1.55. Labels: 600 uppercase, .16em.

**Layout.** 1200px max content width; 24px gutters on small screens, 64px on desktop. Generous
vertical rhythm (`--space-9` 96px between sections). Content is left-aligned by default; centred
only for short section openers. The logo is fixed top-left and must never render below 1/12 of the
layout's largest dimension (120px minimum for the lockup, 32px for the icon).

**Backgrounds.** Flat colour fields — never gradients as decoration. A piece is either a white/
cinza-claro field or a navy field; two background colours per deck or page, no more. The one
permitted "graphic" is an **oversized bumerangue** at 6–14% opacity, bled off an edge, in white
over navy or in azul claro over azul escuro. The supplied `Bumerang-azul-claro.png` tile is the
approved repeating pattern where a texture is genuinely needed.

**Forms — the bumerangue** (Brandbook 06). Two shapes taken straight from the logo icon:
**ida** (delivery — product, what SPL offers) and **volta** (return — legacy, pride, what SPL gets
back). Direction is semantic; picking the wrong one is a brand error, not a style choice. They are
used as frames, masks, lines and cuts. `--clip-cut-br` / `--clip-cut-tl` provide the diagonal
corner cut derived from the same geometry.

**Photography.** Three categories: institucional (colaboradores at work), consumidor (people in
moments of happiness and achievement), produto (perspectives of empreendimentos). Treatment is
deliberately **warm** — "convidativo, positivo, próximo". Cool/steely grading is called out as
incorrect. Photos may be masked into a bumerangue, but the subject must never be fully contained
by the mask: a person or product should break its edge. Type over photography always sits on
`--scrim-bottom`, a navy protection gradient — never on a translucent capsule.
**No SPL photography was supplied**, so every kit, slide and template here shows a labelled
placeholder ("Foto do empreendimento") instead of stock imagery.

**Corners & cards.** Small radii: 4px on controls, 8px on cards, 16–24px only on large media
blocks, pill reserved for switches, avatars and progress tracks. A card is white, 1px
`#E5E5E5` hairline border, 8px radius, `--shadow-sm`. No coloured left-border accents.

**Shadows.** Navy-tinted, never grey or black: `rgba(0,13,53,.06/.08/.12)`. Three steps only —
resting card, hovered card, floating element (search bar, dialog, toast). No inner shadows.

**Transparency & blur.** Sparingly and only over photography or navy: translucent white
(`rgba(255,255,255,.14)`) for inverse icon buttons, and a 2px backdrop blur behind modal scrims.
No frosted-glass panels as a look.

**Motion.** Calm and directional — the brand is "pés firmes no chão", so no bounce, no spring, no
overshoot. `--ease-standard cubic-bezier(.2,.6,.2,1)`; 120ms for hovers, 220ms for entrances,
420ms for progress fills. Movement, when it happens, goes in one direction (the manifesto's
"o movimento é sempre na mesma direção") — slide-in from one side, never scatter.

**States.**
- *Hover* — surfaces darken (`#00196A → #000D35`), never lighten and never fade to a lower opacity; secondary/ghost buttons pick up a 6% navy wash; cards lift 2px and step up one shadow; links go from azul claro to azul médio and gain an underline at 3px offset.
- *Press* — 1px downward nudge, no scale, no colour change.
- *Focus* — 2px azul claro outline at 2px offset (fields also take a 3px 12%-cyan ring). Focus is always visible.
- *Selected* — 2px azul claro underline (nav, tabs) or a 2px azul claro left rule plus 12% white wash (portal sidebar).
- *Disabled* — cinza médio fill, `#8A8A8A` text, `not-allowed` cursor. Never a faded brand colour.

---

## ICONOGRAPHY

The brand book dedicates a section to icons (07, p.45-48) and the rules are firm:

- **Outline only. Icons are never filled.**
- The language alternates **straight and curved corners**, echoing the logo's mix of square cuts and soft ends. New icons must preserve that.
- One colour, or a two-colour combination — following the same contrast/hierarchy rules as the palette.
- **An icon never stands alone**: it always complements a text label ("Paulínia", "2 Dorms.", "Lançamento", "Download", "O que você está procurando?").
- No emoji, no unicode glyphs standing in for icons, no icon font in the brand assets.

**Substitution — please read.** SPL's own icon set exists in the brand book as artwork only; no
SVG/font/sprite was supplied, and the PDF's embedded images could not be extracted here. So
45 **Lucide** icons (ISC) were copied into the project — `assets/icons/*.svg` for plain HTML, and the
same geometry inlined in `components/core/iconPaths.js`, which `components/core/Icon.jsx` renders as
inline `<svg>` stroked in `currentColor`. Outline, 2px, mixed rounded/straight terminals — the
closest available match to the described language. There is no CDN dependency at runtime.
**If SPL can send the real icon set (SVG or font), drop it into `assets/icons/` and replace
`iconPaths.js`; nothing else changes.**

## FONTS

`tokens/fonts.css` loads **Host Grotesk** from Google Fonts (variable, 300–800, italics) because no
licensed binaries were provided. This is the brand's actual family, so it is a delivery-channel
substitution, not a typeface substitution. **Ridley Grotesk** (Fontfabric, commercial) is named by
the brand team but appears nowhere in the brand book and has no webfont here — if it is meant to be
the display face, send the woff2 files and I will add proper `@font-face` rules and a
`--font-display` split.

## Where this system is inferred

No codebase, Figma file or product screenshot was provided — only the brand book and logo artwork.
So: **tokens, palette, typography, shapes, iconography rules, tone and photography direction are
canonical** (straight from the brand book). **Component inventory and screen layouts are inferred**
from the brand book's own website example (p.53 — the nav "Home · Nossos imóveis · Institucional ·
Faça parte · Contato · Portal do cliente · Investidor", the hero "Encontre seu imóvel rápido e
fácil", the "Botaniq Home · Paulínia · 2 Dorms. · Lançamento" property card) plus the institutional
layouts on p.50-52. Anything not evidenced there is a proposal, marked as such in each kit's README.

### Intentional additions

- `Icon` — a wrapper around a substituted glyph set; the brand defines icon *rules* but ships no vectors.
- `Toast`, `Dialog`, `ProgressBar`, `Switch`, `Radio`, `Checkbox`, `Tabs`, `Breadcrumb` — no brand source defines UI primitives; these are the minimum needed for the portal flows and are styled strictly from brand tokens.
- `ObraTimeline`, `PropertyCard` — sector-specific components; `PropertyCard` follows the brand book's own card, `ObraTimeline` does not appear in any source.
- `--status-success` / `--status-danger` — the brand book defines no semantic status colours. Two brand-adjacent values were added so error and success states don't reach for off-brand red/green.
