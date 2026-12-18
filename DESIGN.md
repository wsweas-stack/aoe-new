# DESIGN.md — Arab Orange Economy (AOE) Design System, 2027 Edition

> **To any AI Agent reading this file:** this is the top-level design reference. Read it fully before writing any code. If it conflicts with your own assumptions, **this file wins**. Do not ask about anything already specified here. If something is missing, pick the simplest, fastest option that fits the brand and log it in `DECISIONS.md`.

Reference site: https://aoe-ar.com. Your job is to **redevelop it visually and technically**, not to change its identity or content.

---

## 0. Golden Rules (never break)

| # | Rule |
|---|---|
| 1 | **Locked (never change):** the logo, the brand colors, page names, page content (Arabic text), menu order. |
| 2 | **Open for full redesign:** layout, motion, shapes, typography, imagery, interactions, tech stack. |
| 3 | **Speed beats decoration.** Any effect that hurts performance is simplified or removed. |
| 4 | **Arabic RTL first**, not an LTR design mirrored afterwards. |
| 5 | **No excess:** purposeful motion, one dominant brand color, generous whitespace. |
| 6 | **No boring boxes:** no rows of identical rectangular cards with 8px corners and grey shadows. |
| 7 | **Every section reveals interactively** on scroll, and every clickable element has hover / focus / active states. |
| 8 | **Never invent content.** If copy is missing, insert `[TODO-CONTENT]` and tell the user. |
| 9 | **Never invent brand colors.** See Section 1.1 — the color lock is mandatory. |

---

## 1. Brand

- **Name:** الاقتصاد البرتقالي العربي (Arab Orange Economy, AOE).
- **Logo:** the original files from the live site (`Arab_Orange_Economy_Logo_transparent_horizontal`, and the header logo `لوجو-الاقتصاد.png`). Never redraw, re-proportion, recolor, stretch, or add effects to it. Clear space = height of one logo letter on every side. On dark backgrounds use the transparent version; never place it on a busy image.
- **Tagline (keep verbatim):** «نحو اقتصاد عربي قائم على الابداع»
- **Description (keep verbatim):** «الكيان الأول الذي يسعى إلى إحياء القيمة الحقيقية للإبداع العربي، وتحويل الأفكار الإبداعية والابتكارات إلى قوة اقتصادية مستدامة ومؤثرة في السوق العربي والعالمي.»
- **Essence:** the site unites **Culture + Creativity + Art + Technology + Economy**. The design must make these five feel intertwined, never as separate visual worlds.
- **Visual tone:** confident, modern, warm, Arabic in spirit, world-class. Think international cultural magazines and innovation platforms, not traditional corporate sites.

### 1.1 COLOR LOCK — mandatory protocol

The brand colors are **only** the colors used by the original website and its logo. The agent must **not** guess, approximate, or invent them.

**Step 1 — Extract (do this before any styling):**
1. Open https://aoe-ar.com with Chrome DevTools MCP (or a headless browser).
2. Read the site's global CSS variables. The site runs on Elementor, so check `:root` for `--e-global-color-primary`, `--e-global-color-secondary`, `--e-global-color-text`, `--e-global-color-accent`, and any custom colors.
3. Collect the computed `color`, `background-color`, `border-color`, and `fill` values from: header, nav links, buttons (normal + hover), headings, body text, section backgrounds, footer, stat numbers, and links.
4. Sample the dominant and secondary colors directly from the logo PNG pixels (ignore transparency and anti-aliasing).
5. De-duplicate and sort by usage frequency. Write the result to `brand-colors.json`.

**Step 2 — Lock:** map the extracted values into the tokens below. Only these colors (and tints/shades/alpha mixes derived mathematically from them) may appear in the UI.

```css
:root{
  /* ↓ FILL FROM THE ORIGINAL SITE / LOGO — do not ship with blanks or guesses */
  --brand-primary:   #______;  /* main brand color (the site's/logo's primary) */
  --brand-secondary: #______;  /* second brand color if the site/logo uses one */
  --brand-ink:       #______;  /* the site's main text / dark color */
  --brand-paper:     #______;  /* the site's main background color */
}
```
**Step 3 — Derive:** every other shade is computed from the four tokens above with `color-mix()` (tints toward `--brand-paper`, shades toward `--brand-ink`). No hue outside the brand family may be introduced, including for the "themes" in Section 4.

**Step 4 — Verify:** run a script that scans the final CSS/JS and fails the build if any color literal is not in `brand-colors.json` or derived from it (semantic status colors in 3.1 are the only exception, and only for form feedback).

If the original colors cannot be extracted for any reason, **stop and ask the user** for the hex codes or a screenshot. Do not proceed with a placeholder palette.

---

## 2. Pages & Content (must match the live site verbatim)

### 2.1 Main menu (exact names, exact order)
1. الرئيسية
2. شركاتنا
3. صحافة الاقتصاد البرتقالي
4. الابتكار والتكنولوجيا
5. الثقافة والفن
6. اراء وأقلام
7. الفعاليات
8. المكتبة الرقمية
9. من نحن

### 2.2 Home page sections (in order)
| # | Section | Existing content (keep as-is) | New treatment |
|---|---|---|---|
| 1 | **Hero** | Headline «نحو اقتصاد عربي قائم على الابداع» + description + 4 stats: شريك دائم, دول عربية, مشروع ناشئ, مندوب ومبدع. Four numbered featured articles. | Animated 3D object reacting to the mouse (Section 6) + count-up stats + featured-article ticker |
| 2 | **شركاتنـا** | Links to the Companies page; 3 tech articles: دور التكنولوجيا في تسريع نمو الاقتصاد الإبداعي / الابتكار في العالم العربي.. من التحديات إلى الفرص / الشباب العربي وصناعة المستقبل من خلال الإبداع والابتكار | Smooth horizontal slider with organic-shaped cards |
| 3 | **صحافة الاقتصاد البرتقالي** | 4 news items: ريادة الأعمال الإبداعية ودورها في بناء اقتصاد عربي مستدام / من الفكرة إلى المشروع.. كيف تحول إبداعك إلى فرصة اقتصادية؟ / مستقبل الاقتصاد الإبداعي في العالم العربي / الاقتصاد البرتقالي.. لماذا أصبح الإبداع هو نفط المستقبل؟ (category «الأخبار») | Editorial layout: one large lead story + three smaller ones in varied sizes |
| 4 | **الابتكار والتكنولوجيا** | The 3 tech articles above + «معرفة المزيد» | Tech identity: faint line/particle grid behind the heading |
| 5 | **الثقافة والفن** | الاقتصاد البرتقالي في العالم العربي: كيف تتحول الثقافة والفنون إلى قوة اقتصادية؟ / الفلكور الشعبي / الاستثمار في العقول العربية.. الطريق نحو اقتصاد أكثر ابتكارًا واستدامة + «Load More» | Art identity: subtle Arabic geometric patterns, warm gradients, free-form image masks |
| 6 | **اراء واقلام** | Testimonials: عبير صلاح (مطور ويب), سارة علي (مؤسسة مشروع إبداعي), محمد خالد (مستشار ابتكار وريادة أعمال) | Quote slider with oversized quote marks, soft crossfades, round avatars |
| 7 | **الفعاليات** | حفل تدشين الشركة / توقيع شراكة مع 3 هاند / افتتاح مشروع | Winding timeline instead of stacked cards |
| 8 | **المكتبة الرقمية** | الهوية العربية والإبداع.. كيف نحول ثقافتنا إلى قيمة اقتصادية؟ / كيف تساعد المشاريع الإبداعية في خلق فرص عمل جديدة؟ / من الموهبة إلى الاحتراف.. كيف تبني مسيرتك الإبداعية؟ | Light CSS-3D bookshelf; tilt on hover |
| 9 | **شركاؤنا فى النجاح** | Partner logos | Infinite marquee that pauses on hover |
| 10 | **Newsletter** | «اشترك فى نشرتنا الإخبارية» — «احصل على اخر الاخبار والفعاليات والعروض» — button «ارسل» | Pill-shaped field, instant validation, animated success state |
| 11 | **تواصل معنا** | info@aoe-ar.com — phone as on the site — جمهورية مصر العربية — Facebook, Instagram, X, YouTube | SVG icons, color-shift hover |
| 12 | **Footer** | «جميع الحقوق محفوظة لشركة الاقتصاد البرتقالي العربي» — «الموقع متاح للاعلانات» — «نشر ثقافة الاقتصاد الإبداعي» | — |

### 2.3 Content rules
- **Do not change any text or page name.** Issues found below go to the user in `CONTENT-TODO.md`; never fix them silently:
  - «الفلكور الشعبي» (standard spelling is الفولكلور / الفلكلور)
  - «شركاتنـــــــا» uses kashida stretching; display it without the stretching (visual only)
  - «اراء» lacks a hamza; «شركاؤنا فى» uses alef maqsura
  - Partner logos are placeholders (`logoipsum`), waiting for real logos
  - A duplicated testimonial (محمد خالد) and placeholder avatar photos
  - The phone number is written in an unclear order (`1256 202 63 966+`) — needs confirmation
  - Article excerpts are duplicated across articles and need real text
  - Hero stats currently show "1+" placeholders; real numbers must come from the user
- Article/detail pages keep their **existing slugs** to protect SEO.

---

## 3. Design Tokens

```css
:root{
  /* Brand — all derived from the locked tokens in 1.1 */
  --brand-50:  color-mix(in srgb,var(--brand-primary) 8%,var(--brand-paper));
  --brand-100: color-mix(in srgb,var(--brand-primary) 18%,var(--brand-paper));
  --brand-300: color-mix(in srgb,var(--brand-primary) 55%,var(--brand-paper));
  --brand-500: var(--brand-primary);
  --brand-700: color-mix(in srgb,var(--brand-primary) 75%,var(--brand-ink));
  --brand-900: color-mix(in srgb,var(--brand-primary) 35%,var(--brand-ink));

  --bg:var(--brand-paper); --ink:var(--brand-ink);
  --surface:color-mix(in srgb,var(--brand-paper) 92%,var(--brand-ink));
  --mut:color-mix(in srgb,var(--brand-ink) 62%,var(--brand-paper));
  --line:color-mix(in srgb,var(--brand-ink) 14%,transparent);

  /* Typography */
  --font-ar:"IBM Plex Sans Arabic","Tajawal",system-ui,sans-serif;
  --font-display:"Readex Pro","IBM Plex Sans Arabic",sans-serif;
  --fs-sm:.9rem; --fs-md:1rem; --fs-lg:1.25rem;
  --fs-xl:clamp(1.5rem,3vw,2rem); --fs-2xl:clamp(2rem,5vw,3.25rem); --fs-hero:clamp(2.4rem,7.5vw,5.5rem);
  --lh-body:1.85; --lh-title:1.2;

  /* Space (4px base) */
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-6:24px; --s-8:32px; --s-12:48px; --s-20:80px; --s-32:128px;

  /* Radius — organic and asymmetric */
  --r-sm:12px; --r-md:24px; --r-lg:48px; --r-pill:999px;
  --r-blob-a:48px 12px 48px 12px; --r-blob-b:12px 48px 12px 48px; --r-leaf:120px 20px 20px 20px;

  /* Motion */
  --ease-out:cubic-bezier(.2,.7,.2,1); --ease-io:cubic-bezier(.65,0,.35,1);
  --t-fast:.18s; --t-base:.3s; --t-slow:.8s;

  /* Elevation — hairlines first, soft brand-tinted glow rarely */
  --hair:1px solid var(--line);
  --glow:0 12px 36px color-mix(in srgb,var(--brand-primary) 35%,transparent);
}
```

**Dark mode:** invert only the neutrals: swap `--brand-paper` and `--brand-ink` roles (paper → a very dark mix of `--brand-ink`, text → a light mix of `--brand-paper`). Brand colors stay the same. Works automatically via `prefers-color-scheme` and manually via a toggle.

**Fonts:** Google Fonts with `font-display:swap`, preload two weights only (400, 700), full fallback stack, max two families.

**Contrast:** body text ≥ 4.5:1, large text ≥ 3:1. White text on the brand color is allowed only for large/bold button labels (≥ 18px); otherwise use `--brand-700` or dark text.

### 3.1 Status colors (forms only)
Success / warning / error feedback may use standard semantic colors, only inside form messages and toasts. They never appear in decoration or branding.

---

## 4. The 14 Ready-Made Themes (brand-locked)

A theme changes **surfaces, contrast, and accent weight** — never the brand hue. All 14 are built only from the colors in `brand-colors.json` plus tints and shades computed with `color-mix()`. Switching is done with `data-theme="…"` on `<html>`.

| # | Theme | Recipe (all derived from the locked colors) | Suggested use |
|---|---|---|---|
| 1 | **Signature** (default) | Original site look: paper background, ink text, primary accent | Everything |
| 2 | Signature Dark | Ink background, paper text, primary accent | Night mode |
| 3 | Glow | Dark base, primary gradient glows, strong accent | Hero / events |
| 4 | Soft | Paper base, 8–18% primary tint surfaces | Reading-heavy pages |
| 5 | Bold | Primary as full-bleed background, ink text | Campaign banners |
| 6 | Ink | Ink background, primary used only for lines and links | Tech & innovation |
| 7 | Paper | Pure paper, hairlines only, minimal accent | Press / articles |
| 8 | Duotone | Primary + ink two-tone imagery and surfaces | Culture & art |
| 9 | Dusk | Mid-dark mix of primary and ink, light text | Events |
| 10 | Dawn | Light mix of primary and paper, ink text | Newsletter |
| 11 | Contrast+ | Maximum contrast variant (AAA) | Accessibility mode |
| 12 | Print | Paper and ink only, no gradients | Print stylesheet |
| 13 | Focus | Low-saturation primary, distraction-free | Reader mode |
| 14 | Mono | Ink tones only with primary on interactive items | Data / dashboards |

If a secondary brand color was found during extraction, themes may use it as the accent for specific sections; otherwise they must use tints/shades of the primary.

---

## 5. Visual Language: Culture + Creativity + Art + Technology

Each area has its own **signature motif**, all within one family (brand colors + hairlines + organic shapes):

| Area | Signature element | Implementation |
|---|---|---|
| **Economy / Creativity (global)** | Flowing brand-colored waves | Animated SVG paths as section dividers |
| **Technology & Innovation** | Particles + wireframe + thin circle lines | Light Canvas/WebGL, hairline strokes |
| **Culture & Art** | Abstract Arabic geometric patterns, brush strokes, grain | SVG patterns at 6–10% opacity, free-form masks |
| **Press** | Editorial layout, large headlines, oversized article numbers | Mixed sizes, thin rules |
| **Events** | Winding path / timeline | SVG path drawn on scroll |
| **Digital Library** | 3D books / files | CSS `perspective` + `transform-style:preserve-3d` |

### 5.1 Shapes
- **Forbidden:** rows of identical rectangular cards. **Use:** asymmetric radii (`--r-blob-*`), `clip-path`, SVG masks, leaf/drop/arch image crops, overlapping image-and-text compositions, irregular bento layouts.
- Borders: 1px hairline. Shadows only on hover and only brand-tinted.

### 5.2 Imagery (modern replacement)
Current images (generic stock photos and an unrelated athlete photo) are **replaced** with one unified modern image language:
1. **Abstract 3D / generative art** in the brand colors, expressing the idea (brain, spark, wave, book, economic loop) instead of stock faces.
2. **Duotone treatment** for any real photo (events, team) using a unified brand/ink overlay (`mix-blend-mode:multiply` or an SVG filter).
3. **Art-tech collage:** cut-paper and Arabic ornamental pieces combined with UI/data fragments, light grain.
4. **Testimonial faces:** a round avatar in the same illustration style, or a verified real photo. Never use an unrelated photo (e.g. an athlete) for an entrepreneur testimonial.
5. **Technical requirements:** AVIF then WebP, `srcset` + `sizes`, `loading="lazy"` for everything below the fold, `decoding="async"`, explicit `width`/`height`, blur/color placeholder, LCP image with `fetchpriority="high"`, each image ≤ 150 KB, SVGs optimized with SVGO.
6. Never generate images containing distorted Arabic text or real brand logos. No real people's likeness without permission.
7. Descriptive Arabic `alt` text for content images; decorative images use `alt=""` and `aria-hidden`.

---

## 6. Hero 3D

**Requirements**
- An animated 3D object (a particle sphere, a noise-deformed blob, or a symbolic shape related to the logo) in brand colors that rotates slowly and reacts to the mouse (tilt, parallax, particles attracted to the cursor).
- **Only this first section** carries the heavy 3D scene. The rest of the site is lightweight 2D.
- Two animated SVG waves under it, moving at different speeds, blending into the next section.
- Text sits above the scene with `pointer-events:none`, except buttons.

**Implementation & performance**
1. Lightest option (preferred): Canvas 2D with ~500 points on a Fibonacci sphere. Stronger option: Three.js / React Three Fiber, **lazy-loaded** (`lazy` + `Suspense`) with a static image fallback.
2. Cap `devicePixelRatio` at 2 (1.5 on mobile) and halve the particle count on mobile.
3. Pause rendering when off-screen (`IntersectionObserver`) and when the tab is hidden.
4. Touch devices: replace the mouse with tilt (optional `deviceorientation`) or slow auto-rotation.
5. `prefers-reduced-motion`: static scene or very slow rotation.
6. Never block first paint: text renders first, the scene fades in.

---

## 7. Motion & Interaction

### 7.1 Scroll reveal
- Default: enter **from left to right** (`translateX(-48px) → 0` with `opacity 0 → 1`), `.8s`, `--ease-out`, staggered 80–120 ms between siblings.
- Allowed variants: fade, small scale (.96 → 1), SVG line drawing, word-by-word headline reveal.
- Runs once per element (`IntersectionObserver`, threshold .15), then unobserves.
- No more than ~6 simultaneously animating elements.

### 7.2 Hover / Focus / Press
| Element | Interaction |
|---|---|
| Primary button | Lifts 3px, brand glow, shape morphs from asymmetric to full pill |
| Secondary button | Border and text shift to brand color |
| Nav links | Underline draws itself from the inline-start edge |
| Cards | Lift 6px, ≤1° tilt, asymmetric corners swap |
| Images | Scale 1.05 inside their frame + partial duotone release |
| Social icons | Color shift + 8° rotation |
| Buttons on press | `scale(.97)` |
- Every interactive element has a clear `:focus-visible` ring (2px brand color, 3px offset).
- Wrap hover effects in `@media (hover:hover)` and provide `:active` states for touch.

### 7.3 Other motion
- **Slider:** native `scroll-snap` (no heavy library), round arrows, touch drag, progress indicators, RTL-aware, keyboard accessible.
- **Count-up numbers** on reveal (≤ 1.4 s).
- **Partner marquee.**
- **Reading-progress bar** on article pages.
- **Page transitions:** fade + slight slide via the View Transitions API with a fallback.
- **Custom cursor:** optional, lightweight, desktop only, never hides the native cursor from accessibility tools.

### 7.4 Restraint
One hero motion per screen. Durations between .18 s and .8 s. Infinite loops only for waves, the marquee, and the 3D scene. Motion never blocks reading or clicking.

---

## 8. React Components

Each component is standalone, reusable, with clear props and these states: default / hover / focus / active / disabled / loading / error.

`<Header>` (transparent → blurred on scroll; full-screen mobile menu with slide-in) · `<Logo>` · `<Hero3D>` · `<Wave>` · `<Reveal>` · `<Counter>` · `<Button variant="primary|ghost|link">` · `<Chip>` · `<ArticleCard variant="feature|compact|leaf">` · `<Slider>` · `<Timeline>` · `<EventItem>` · `<Testimonial>` · `<BookShelf3D>` · `<LogoMarquee>` · `<NewsletterForm>` · `<SectionTitle>` · `<LoadMore>` · `<ThemeSwitcher>` · `<ModeToggle>` · `<Footer>` · `<SocialLinks>` · `<Breadcrumb>` · `<Pagination>` · `<Skeleton>` · `<Toast>`.

---

## 9. Responsive

- **Mobile-first.** Breakpoints: 480 / 768 / 1024 / 1280 / 1536. Use `clamp()` for type and spacing, and `@container` queries where useful.
- Touch targets ≥ 44×44 px. The page never scrolls horizontally; wide content (tables, code) scrolls inside its own container.
- Mobile: full-screen hamburger menu, a simpler hero (fewer particles), slider showing 1.5 cards.
- Ultra-wide screens: max container 1280–1440 px with backgrounds extending edge to edge.
- `viewport-fit=cover` and `env(safe-area-inset-*)` for notched devices.
- Test at: 360×640, 390×844, 768×1024, 1366×768, 1920×1080, 2560×1440, and landscape.

---

## 10. Performance (top priority)

**Targets:** LCP ≤ 2.0 s · INP ≤ 150 ms · CLS ≤ 0.05 · TBT ≤ 150 ms · Lighthouse ≥ 95 (mobile).

- Vite + React 18/19 + TypeScript. **Code-split** per route (`React.lazy`) and for anything heavy (3D).
- Initial JS ≤ 150 KB gzip. No heavy animation library if CSS/WAAPI suffices; if needed, Framer Motion or GSAP with partial imports only.
- SSR/SSG where possible (Next.js or Vite SSG) for SEO and fast first paint; otherwise pre-render static pages.
- Fonts: preload + `swap` + Arabic/Latin subsets.
- Animate only `transform` and `opacity`. Use `will-change` sparingly and remove it afterwards.
- CDN + Brotli + long cache for hashed assets + a Service Worker for static assets.
- No third-party requests on the critical path; load analytics after first interaction.
- Monitor with Chrome DevTools locally and Web Vitals in production.

---

## 11. Accessibility, SEO, RTL

- `<html lang="ar" dir="rtl">`. Use **logical properties** (`margin-inline`, `padding-inline`, `inset-inline`), never hard-coded left/right.
- Directional icons (arrows) flip in RTL. Numbers, emails, and phone numbers sit inside `dir="ltr"` when needed.
- Semantic HTML (`header, nav, main, section, article, footer`), a single `h1`, correct heading order, a "skip to content" link.
- WCAG 2.2 AA, full keyboard navigation, Arabic `aria-label` on icon-only buttons, `aria-live` for form messages.
- Respect `prefers-reduced-motion`, `prefers-color-scheme`, and `prefers-contrast`.
- SEO: Arabic title/meta/Open Graph, `schema.org` (Organization, Article, Event), sitemap, canonical URLs, existing URLs preserved.

---

## 12. Skills & Tools in This System

The original request named ten skills/tools. **If a tool is available to you, use it; if not, apply the matching principle by hand.**

### Design principles
| Name | How it applies here |
|---|---|
| **Hallmark** | A constant identity signature: logo + brand color + organic shapes. Every page carries the same stamp. |
| **Hairline** | 1px borders, thin dividers, thin-stroke icons (stroke 1.5), no heavy shadows. |
| **Astryx** | Calm cosmic depth: glow, particles, gradients — only in the hero and tech sections. |
| **21st Dev MCP** | A source of modern React components; borrow structure and hover details, then fully adapt them to the brand rather than copying as-is. |
| **Unslop** | Anti-"generic generated look": no template layouts, no stock purple gradients, no rows of identical cards, no filler copy. Every element has a reason. |
| **14 themes** | Section 4. |

### Workflow tools
| Tool | Role |
|---|---|
| **OmniRoute** | Routes tasks between models: a strong model for architecture and design, a fast/cheap one for repetitive work. |
| **Chrome DevTools MCP** | Runs the site for real, measures Lighthouse/LCP/CLS, inspects network and console, tests responsiveness, and **extracts the brand colors** (Section 1.1). Never declare a page done before measuring it. |
| **Superpowers** | Methodology: written plan → small steps → test → self-review → deliver. |
| **MarkItDown** | Converts the live site's pages and documents to Markdown to extract content verbatim. |
| **Graphify** | Maps pages, sections, links, and components before building so no page is lost. |

> Honesty note: I have not verified the official descriptions of these tools; the roles above are based on their names and common practice. If official documentation exists for any of them, it overrides this table.

---

## 13. Suggested Project Structure

```
src/
  app/            # router, providers, theme
  styles/         # tokens.css, base.css, themes.css, motion.css
  components/     # ui/ (Button, Chip…), sections/, three/ (Hero3D)
  pages/          # Home, Companies, Press, Innovation, Culture, Opinions, Events, Library, About, Article
  content/        # ar.json  ← original Arabic text only, single source of truth
  hooks/          # useReveal, useCount, useReducedMotion, useTheme
  assets/         # images (avif/webp), svg, fonts
brand-colors.json  DESIGN.md  DECISIONS.md  CONTENT-TODO.md
```

---

## 14. Agent Workflow (in order)

1. **Read** this file. Extract the **brand colors** (Section 1.1) into `brand-colors.json`.
2. **Extract** the current site's content verbatim into `content/ar.json` (MarkItDown / fetch).
3. **Map** the pages (Graphify) and confirm they match Section 2.
4. **Build** tokens and themes, then the core components.
5. **Build** the home page section by section, then the inner pages with the same system.
6. **Measure** after each section (DevTools MCP): performance, responsiveness, accessibility, color compliance.
7. **Review** the checklist below, then deliver with `DECISIONS.md` and `CONTENT-TODO.md`.

---

## 15. Definition of Done

- [ ] Logo, **colors (from `brand-colors.json`)**, page names, and content are identical to the original.
- [ ] Menu and section order match Section 2.
- [ ] Hero 3D reacts to the mouse, pauses off-screen, and has a fallback.
- [ ] Waves, moving elements, and a slider that works by touch, arrows, and keyboard.
- [ ] Each section reveals from the left, with no excess, and respects `reduced-motion`.
- [ ] No row of identical square cards; varied organic shapes.
- [ ] Images are modern, unified, AVIF/WebP, lazy, with alt text.
- [ ] Hover/focus/active on every interactive element.
- [ ] 14 brand-locked themes switch instantly + dark mode.
- [ ] Responsive on all sizes with no horizontal scroll.
- [ ] LCP ≤ 2 s, CLS ≤ .05, Lighthouse ≥ 95 on mobile.
- [ ] RTL correct + WCAG AA + SEO.
- [ ] A color-audit script passes: no color outside the brand family.
- [ ] Content issues from Section 2.3 are in `CONTENT-TODO.md`, not silently edited.

---

## 16. Forbidden

- Changing the logo, colors, page names, or text without permission.
- **Introducing any color that is not from the original site/logo (or derived from it).**
- Grids of identical squares, heavy grey shadows, generic purple gradients.
- Generic or unsuitable stock images (e.g. athletes in entrepreneur testimonials).
- Unjustified fonts, libraries, or JS weight; motion that hurts performance.
- Hard-coded left/right instead of logical properties.
- Guessing content or contact details; inventing statistics (the Hero numbers come from the user).
- Declaring completion without real measurement and verification.

---
*Version 1.1 — December 2026 — ready to feed to any AI Agent (Claude Code / Cursor / Copilot / Windsurf and others). Place it at the project root as `DESIGN.md` and reference it from `CLAUDE.md`, `AGENTS.md`, or the tool's rules.*
