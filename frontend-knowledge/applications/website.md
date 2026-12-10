# Joorweb Website

This file records the Company Website as it is implemented in `apps/website`. It is not a second design system. It does not change `design-system/token-taxonomy/approved-decisions.md`, `packages/design-tokens`, or the shared token taxonomy. The landing palette below is website-specific. It is not Enterprise Blue, and it is not mapped onto semantic tokens.

`packages/shared-ui` is a dependency of this app. The landing imports `NavigationMenu`, `IconButton`, `Button`, `Switch`, and `Badge`. It does not import `TextInput`, `Tabs`, `SectionHeader`, `ProgressIndicator`, or `Tooltip`. How those five are used, and why the other controls stayed in the website, is Shared UI consumption. Shared UI does not contain the landing palette, neon, glass, gradients, glow, or motion. Semantic tokens still have no mappings. Catalog status is unchanged.

Sources: `apps/website/src/app/layout.tsx`, `apps/website/src/app/page.tsx`, `apps/website/src/components/LandingPage.tsx`, `apps/website/src/styles/global.css`, `apps/website/src/styles/iransans.css`, `apps/website/src/content/landing-document.ts`, `apps/website/src/landing/theme.ts`, `apps/website/src/landing/motion.ts`, `apps/website/src/landing/reduced.ts`, `apps/website/src/landing/tilt.ts`, `apps/website/src/landing/migrate.ts`, `apps/website/src/landing/format.ts`, and every component from `apps/website/src/components/Preloader` through `apps/website/src/components/Footer` with its CSS.

## Scope

`apps/website` is the Next.js Company Website. The root Vite app also renders a landing from `src/App.tsx`. They are two implementations. Which tree is deployed at `joorweb.com` was not re-checked on 9 Dec 2026. Unknown. The only route in this Next app is the Persian RTL landing. `page.tsx` renders `LandingPage` and nothing else. There is no store login, no auth API, no Admin screen, no Builder, no Puck editor, and no Page Schema runtime. Copy, prices, and section order are hardcoded in `landing-document.ts` and the section components.

The page is one scroll document. `html` is `lang="fa"` and `dir="rtl"`. CSS uses physical `left` and `right`. There is no English copy and no LTR stylesheet.

## Section order

`landingSectionOrder` in `apps/website/src/content/landing-document.ts` is the order `LandingPage` renders:

1. Preloader, until it finishes. Reduced motion or `?static` skips the timed intro and then unmounts it.
2. Glow. Not a section. A pointer light.
3. Header
4. Thread. Not a section. A scroll overlay. `Thread.tsx` draws an empty SVG; `motion.ts` computes the path.
5. Hero
6. Reveal
7. Flow
8. Arms
9. Standards
10. Grow
11. Migration
12. White label
13. Pricing
14. FAQ
15. CTA
16. Footer

`apps/website/src/app/layout.tsx` loads `iransans.css` and `global.css`. Each section imports its own CSS. The layout also injects one boot script: `themeBoot` from `theme.ts`, then `reducedBoot` from `reduced.ts`.

## Commands

From `apps/website/package.json`, package name `@joorweb/website`:

| Script | Command |
| --- | --- |
| `dev` | `next dev --port 3100` |
| `build` | `next build` |
| `typecheck` | `tsc --noEmit` |
| `lint` | `oxlint` |

There is no `start` script. Dependencies used by the page are `@joorweb/shared-ui` (`workspace:*`), `gsap` 3.12.5, `lenis` 1.1.13, `next` 16.4.6, `react` and `react-dom`. `next.config.ts` sets `output: 'standalone'` and `transpilePackages: ['@joorweb/shared-ui']`. No other app’s scripts belong to this page.

## Visual identity

Eight-digit colors are `#RRGGBBAA` as written in CSS. Alpha is that last byte divided by 255. The tables keep the source spelling.

### Dark theme, the default

From `apps/website/src/styles/global.css` `:root`:

| Token in the landing CSS | Value | RGB |
| --- | --- | --- |
| `--bg` | `#07060d` | rgb(7, 6, 13) |
| `--card` | `#110f1c` | rgb(17, 15, 28) |
| `--line` | `#ffffff14` | rgb(255, 255, 255) alpha 20/255 |
| `--mut` | `#a29fbd` | rgb(162, 159, 189) |
| `--p` | `#6d5df5` | rgb(109, 93, 245) |
| `--p2` | `#4f46e5` | rgb(79, 70, 229) |
| `--m` | `#e5357f` | rgb(229, 53, 127) |
| `--c` | `#ff4d6d` | rgb(255, 77, 109) |
| `--g` | `linear-gradient(120deg, #7c6cff, #c04cf2 50%, #ff3d7f)` | stops rgb(124, 108, 255), rgb(192, 76, 242), rgb(255, 61, 127) |

`--p`, `--p2`, and `--m` are declared on `:root` and are not referenced by a landing rule. `:root` also declares `--c: #ff4d6d`. `WhiteLabel.css` does reference `var(--c)` on `.u-brands button`. Each preset button sets its own `--c` to that brand’s first color, so the painted dot is the inline value, not the `:root` value. The custom name field is a `label`, not one of those buttons. The painted brand gradient is `--g`. Do not treat these variables as a semantic scale.

Body text is `#f4f2ff`, rgb(244, 242, 255), on `--bg`, line-height 1.85. Other recurring dark colors, all from the cited CSS:

| Use | Value | RGB |
| --- | --- | --- |
| Lead, reveal caption | `#cbc6e6` | rgb(203, 198, 230) |
| Nav link, strike, several labels | `#cfcbe8` | rgb(207, 203, 232) |
| Pill text | `#e6defe` | rgb(230, 222, 254) |
| Tag, check marks, FAQ plus | `#ff7aa8` | rgb(255, 122, 168) |
| Sample note | `#7d7a96` | rgb(125, 122, 150) |
| Phone placeholder | `#9b97b8` | rgb(155, 151, 184) |
| Inactive step | `#6f6c88` | rgb(111, 108, 136) |
| Plan feature text | `#ddd8f5` | rgb(221, 216, 245) |
| Green chip text | `#bbf7d0` | rgb(187, 247, 208) |
| Green up value | `#86efac` | rgb(134, 239, 172) |
| Green solid | `#22c55e` | rgb(34, 197, 94) |
| Yearly badge text | `#4ade80` | rgb(74, 222, 128) |
| Wave bar | `#c4b5fd` | rgb(196, 181, 253) |
| Aurora 1 | `#4f46e5` | rgb(79, 70, 229) |
| Aurora 2 | `#c0127a` | rgb(192, 18, 122) |
| Aurora 3, core mid | `#7c3aed` | rgb(124, 58, 237) |
| Core edge | `#3b0764` | rgb(59, 7, 100) |
| Core highlight | `#fff` | rgb(255, 255, 255) |
| Core mid stop | `#c4b5fd` | rgb(196, 181, 253) |
| Mobile nav | `#0d0b18f5` | rgb(13, 11, 24) alpha 245/255 |
| Panel chrome | `#0d0b18` | rgb(13, 11, 24) |
| Card pair | `#16132a` to `#0e0c19` | rgb(22, 19, 42), rgb(14, 12, 25) |
| Hot plan | `#2a1450` to `#150c2a` | rgb(42, 20, 80), rgb(21, 12, 42) |
| Avatar inner | `#120f22` | rgb(18, 15, 34) |
| Track node | `#1d1838` | rgb(29, 24, 56) |
| Instagram tile | `#f9ce34`, `#ee2a7b`, `#6228d7` | rgb(249, 206, 52), rgb(238, 42, 123), rgb(98, 40, 215) |
| FIFO split | `#818cf8`, `#f472b6` | rgb(129, 140, 248), rgb(244, 114, 182) |
| Warning partial | `#f59e0b33` / `#fcd34d` | rgb(245, 158, 11) alpha 51/255, rgb(252, 211, 77) |
| Negative | `#ef444433` / `#fca5a5` | rgb(239, 68, 68) alpha 51/255, rgb(252, 165, 165) |
| Scrolled header | `#07060dcc` | rgb(7, 6, 13) alpha 204/255 |

Thread stroke, `apps/website/src/components/Thread/Thread.tsx`: linear gradient top to bottom, `#7c6cff` at 0, `#c04cf2` at 0.5, `#ff3d7f` at 1. Dot fill `#fff`.

### Light theme

`html[data-theme=light]` in `apps/website/src/styles/global.css` replaces:

| Token or surface | Value | RGB |
| --- | --- | --- |
| `--bg` | `#f7f7fb` | rgb(247, 247, 251) |
| `--card` | `#fff` | rgb(255, 255, 255) |
| `--line` | `#1e1a4a14` | rgb(30, 26, 74) alpha 20/255 |
| `--mut` | `#5f5b7a` | rgb(95, 91, 122) |
| body background | `#f7f7fb` | rgb(247, 247, 251) |
| body text | `#17142e` | rgb(23, 20, 46) |
| text gradient | `linear-gradient(120deg, #5b4bf0, #b02ee0 50%, #e5266e)` | rgb(91, 75, 240), rgb(176, 46, 224), rgb(229, 38, 110) |
| tag | `#d0246b` | rgb(208, 36, 107) |
| lead | `#4a4766` | rgb(74, 71, 102) |
| muted and `.x-sample` | `#6b6888` | rgb(107, 104, 136) |
| pill | background `#ffffffb3`, border `#7c6cff33`, text `#5b4bd6`, shadow `0 6px 20px -10px #7c6cff55` | |

`body::before` is a fixed full-viewport wash, z-index -1: `radial-gradient(900px 600px at 85% -10%, #e9e3ff 0, transparent 60%)`, `radial-gradient(700px 500px at -10% 40%, #ffe4f1 0, transparent 60%)`, `radial-gradient(800px 600px at 60% 110%, #e0e7ff 0, transparent 60%)`.

The repeated light card surface, used by Reveal, Flow, Arms, Standards, Grow, Migration, White Label, Pricing, and FAQ, is `linear-gradient(160deg, #ffffffe6, #ffffffb8)`, border `#ffffff`, shadow `0 1px 0 #fff inset, 0 2px 6px #1e1a4a0a, 0 24px 60px -28px #3b2fa04d`, `backdrop-filter: blur(18px)`, text `#17142e`. Section CSS cites the exact selector. CTA and the hot plan do not use that surface. Footer in light stays a dark band: background `#12102a`, text `#a29fbd`, and it resets `--mut` to `#a29fbd`.

## Fonts

`apps/website/src/styles/iransans.css` registers family `IRANSans`, `font-display: swap`, normal style. Each weight lists woff2, then woff, then ttf:

| Weight | Files under `apps/website/src/assets/fonts/` |
| --- | --- |
| 200 | `woff2/IRANSansWeb_UltraLight.woff2`, `woff/IRANSansWeb_UltraLight.woff`, `ttf/IRANSansWeb_UltraLight.ttf` |
| 300 | `woff2/IRANSansWeb_Light.woff2`, `woff/IRANSansWeb_Light.woff`, `ttf/IRANSansWeb_Light.ttf` |
| 400 | `woff2/IRANSansWeb.woff2`, `woff/IRANSansWeb.woff`, `ttf/IRANSansWeb.ttf` |
| 500 | `woff2/IRANSansWeb_Medium.woff2`, `woff/IRANSansWeb_Medium.woff`, `ttf/IRANSansWeb_Medium.ttf` |
| 700 | `woff2/IRANSansWeb_Bold.woff2`, `woff/IRANSansWeb_Bold.woff`, `ttf/IRANSansWeb_Bold.ttf` |

`body` uses `IRANSans, Tahoma, sans-serif` (`apps/website/src/styles/global.css`). Vazirmatn is not in the stack and no stylesheet loads it. Landing rules request weight 500 (preloader percent, table headers, accounting document headers) and 700 (buttons, logo, mark, tags, titles, prices, core mark). Weights 200 and 300 are installed and not selected by a landing rule. No rule sets `font-weight: 900`. No `@font-face` above 700 exists.

Sizes that the landing actually sets:

| Element | Size | Source |
| --- | --- | --- |
| Body | inherited, line-height 1.85 | `global.css` |
| Logo | 22px, weight 700, gap 10px | `global.css` `.logo` |
| Mark `.lm` | 20px, weight 700, box 34×34, radius 12px, rotate -8deg | `global.css` |
| Preloader mark `.lm.big` | 44px, box 84×84, radius 24px | `Preloader.css` |
| Pill | 14px | `global.css` |
| Lead | 18px, max-width 560px; 16px at `max-width: 600px` | `global.css` |
| Muted, tag | 14px; tag letter-spacing 0.5px | `global.css` |
| Section title `.ttl` | `clamp(28px, 4vw, 52px)`, weight 700, line-height 1.4 | `global.css` |
| Left-aligned title `.ttl.l` | same size, `text-align: right`, margin-bottom 22px | `global.css` |
| Generic `h1` | `clamp(38px, 6.4vw, 86px)`, weight 700, line-height 1.3, letter-spacing -1px | `Hero.css` |
| Hero `h1` that wins | `clamp(34px, 4.8vw, 70px)` from `.j5-hero h1` | `Hero.css` |
| Short desktop hero | `.j5-hero h1` becomes `clamp(28px, 3.4vw, 44px)` only inside `max-height: 640px` and `min-width: 1001px` | `Hero.css` |
| Hero lead in that short query | 14px, line-height 1.7; muted hidden; pill 12px | `Hero.css` |
| Nav link | 15px | `Header.css` |
| Header buttons | 14px, padding 8px 18px, radius 12px | `Header.css` |
| Menu button | 26px | `Header.css` |
| Theme button | 18px in a 40×40 box | `Header.css` |
| Flow scene `h3` | `clamp(20px, 2.2vw, 28px)` | `Flow.css` |
| Arms `h3` | 19px | `Arms.css` |
| Stock number | 44px, weight 700 | `Arms.css` |
| Standards result | 26px, weight 700 | `Standards.css` |
| Price, four-column | 28px, weight 700 (the 36px rule is overridden by `.j5-plans .price b`) | `Pricing.css` |
| Plan name | 22px | `Pricing.css` |
| FAQ question | inherited size, weight 700; plus 24px | `Faq.css` |
| CTA `h2` | `clamp(28px, 4.4vw, 56px)`, line-height 1.4 | `Cta.css` |
| Footer heading | 16px | `Footer.css` |
| Copyright | 14px | `Footer.css` |

Persian digits for counts and money come from `apps/website/src/landing/format.ts` via `toLocaleString('fa-IR')`. Prices append the three zeros as the characters `٬۰۰۰` after that formatted number (`moneyThousands`).

## Shared layout

From `apps/website/src/styles/global.css`:

- Universal border-box, margin 0, padding 0.
- `.wrap` max-width 1240px, auto margins, padding `0 22px`. `.narrow` max-width 820px.
- `.sec` padding `110px 0`, `position: relative`. At `max-width: 600px`, padding `80px 0`.
- `.grad` clips `--g` to text. In dark, the hero gradient line also has `filter: drop-shadow(0 0 30px #c04cf255)`.
- `.btn` inline-flex, padding `12px 24px`, radius 14px, weight 700, no border, `transition: .3s`, `color: #fff`, nowrap.
- `.btn.neon` background `--g`, shadow `0 0 0 1px #ffffff22 inset, 0 10px 40px -8px #c04cf2aa`. Hover: `translateY(-2px)`, shadow `0 0 0 1px #fff4 inset, 0 16px 50px -6px #ff3d7fcc`.
- `.btn.glass` background `#ffffff10`, border `1px solid #ffffff22`, `backdrop-filter: blur(10px)`. Hover background `#ffffff1c`.
- `.tilt` sets `--mx: 50%` and `--my: 50%`, transition transform `.25s ease-out`, `transform-style: preserve-3d`.

`apps/website/src/components/PhoneForm/PhoneForm.css`: form is flex, gap 6px, max-width 520px, padding 7px, radius 18px, background `#ffffff0f`, border `1px solid #ffffff22`, blur 16px, shadow `0 20px 60px -20px #000`. Input is transparent, padding `0 14px`, text `#fff`. An invalid `09` + 9 digits check adds class `err` and `@keyframes sh` (`translateX(6px)` then `translateX(-6px)`, 0.4s). At `max-width: 600px` the button padding is `11px 14px`. Submit does not call a network. Success label is `کد ارسال شد ✓`. Placeholder is `شماره موبایل`.

`apps/website/src/landing/tilt.ts` runs only when the media query `(hover: none)` is false and motion is not reduced. On `.tilt`, pointer position sets `--mx` and `--my` as percentages and `transform: perspective(900px) rotateX((0.5 - y) * 6deg) rotateY((x - 0.5) * 8deg)`. Mouse leave clears the transform.

## Breakpoints

These are the landing media queries. Login CSS breakpoints are not part of this page.

| Query | What changes | File |
| --- | --- | --- |
| `max-width: 600px` | Section padding 80px, lead 16px | `global.css` |
| `max-width: 1000px` | Nav becomes a closed dropdown; hamburger shown; glass login hidden; row `space-between` | `Header.css` |
| `max-width: 600px` | Header neon button hidden | `Header.css` |
| `min-width: 1001px` | `.j5-hero .x-hgrid` columns `1fr 1.1fr` | `Hero.css` |
| `max-width: 1000px` | Hero grid and demo become one column; acts row-wrap, `flex: 1 1 180px` | `Hero.css` |
| `max-width: 1000px` and `min-width: 601px` | Console min-height 360px | `Hero.css` |
| `max-width: 600px` | Hero padding-top 100px; console min-height 340px, padding 14px, radius 24px; `.x-acts` column | `Hero.css` |
| `max-width: 1250px` | `.u-demo` one column; its acts static, row wrap, min-height 120px, item `flex: 1 1 170px`; console `margin-left: 0` | `Hero.css` |
| `max-width: 1200px` and `min-width: 1001px` | `.x-demo` one column; `.x-acts` absolute `left: -8px; bottom: -14px; width: 190px`; console `margin-left: 60px` | `Hero.css` |
| `max-height: 640px` and `min-width: 1001px` | Shorter hero, reveal, and flow type and padding | `Hero.css`, `Reveal.css`, `Flow.css` |
| `max-width: 1000px` | Reveal pin min-height 0; hub height 520px; smaller arm chips; core 96px | `Reveal.css` |
| `max-width: 600px` | Store card padding `16px 20px` | `Reveal.css` |
| `max-width: 1000px` | Flow becomes one column; scenes all visible; step list and bar hidden | `Flow.css` |
| `max-width: 600px` | Flow scene padding 20px; instagram row stacks; P&L grid `1fr 1fr` | `Flow.css` |
| `max-width: 1000px` | Arms grid 2 columns | `Arms.css` |
| `max-width: 600px` | Arms grid 1 column | `Arms.css` |
| `max-width: 1000px` | Standards one column | `Standards.css` |
| `max-width: 600px` | Standards padding 20px | `Standards.css` |
| `max-width: 1000px` | Grow panel one column | `Grow.css` |
| `max-width: 600px` | Grow padding 20px; tab button 13px, padding `8px 10px` | `Grow.css` |
| `max-width: 1000px` | Migration grid one column | `Migration.css` |
| `max-width: 600px` | Savings results 2 columns; drop and calc padding 18px | `Migration.css` |
| `max-width: 1000px` | White-label grid one column | `WhiteLabel.css` |
| `max-width: 600px` | Panel body one column; aside hidden; feature cards one column | `WhiteLabel.css` |
| `max-width: 1100px` | Plans 2 columns | `Pricing.css` |
| `max-width: 600px` | Plans 1 column | `Pricing.css` |
| `max-width: 1000px` | Footer 2 columns | `Footer.css` |
| `max-width: 600px` | Footer 1 column | `Footer.css` |
| `prefers-reduced-motion: reduce` | Animations and transitions forced to about 0.01ms | `global.css` |

`apps/website/src/landing/motion.ts` also branches at `min-width: 1001px` versus `max-width: 1000px`, and the thread margin uses `innerWidth <= 1000`.

Cascade that the current markup actually hits: Hero’s demo has both `x-demo` and `u-demo`. `.u-demo .x-acts` (specificity two classes, inside `max-width: 1250px`) beats the later `.x-acts { position: absolute ... }` and the `max-width: 600px` `.x-acts { flex-direction: column }`. `.u-demo .x-console { margin-left: 0 }` beats `.x-console { margin-left: 60px }`. For this hero, from 1250px down, the action cards stay in normal flow as a wrapping row with `flex: 1 1 170px`, and the console has no 60px left margin. The absolute-card rule is in the file and does not win.

`.j5-hero h1` comes after `.x-hero h1`, same specificity, so the hero heading is `clamp(34px, 4.8vw, 70px)` except in the short-and-wide query, where `.j5-hero h1` is `clamp(28px, 3.4vw, 44px)`.

## Animation architecture

GSAP and Lenis stay in `apps/website/src/landing/motion.ts`. That file is the only module that imports `gsap`, `gsap/ScrollTrigger`, or `lenis`. Versions are `gsap` 3.12.5 and `lenis` 1.1.13 from `apps/website/package.json`.

Theme and motion are separate. `theme.ts` reads and writes `localStorage` key `jw-theme`, sets `document.documentElement.dataset.theme` to the stored string or `dark`, and toggles only between `light` and `dark`. It does not import GSAP and does not refresh ScrollTrigger. `reduced.ts` answers `isReduced()` (`prefers-reduced-motion: reduce` or a query string containing `static`) and exports `reducedBoot`. The boot script runs both strings before paint. `themeBoot` does not add class `rm`. `reducedBoot` does not set `data-theme`.

`LandingPage` stays a composer. After the preloader sets ready, one effect dynamically imports `motion.ts` and calls `startMotion()`. Cleanup calls `stopMotion()`. A second `startMotion()` stops the previous session first, so React strict mode does not leave two Lenis instances or two sets of ScrollTriggers. `stopMotion()` removes the scroll listener, the resize listener, the document click listener, the reduced-motion media listener, image load listeners, the ResizeObserver, ScrollTrigger refresh listeners, the GSAP ticker callback, and Lenis. It reverts the GSAP context and kills any ScrollTrigger that context revert left behind. Pending timers, including the 900ms migration delay, are cleared. `document.fonts.ready`, image `load`, `window` `load`, and a 200ms timer each call the session refresh. Resize calls `lenis.resize()`; ScrollTrigger’s own resize refresh rebuilds the thread and calls `lenis.resize()` again from the refresh handler. Lenis uses `lerp: 0.09` and `smoothWheel: true`. Its scroll calls `ScrollTrigger.update`. A GSAP ticker calls `lenis.raf(time * 1000)` and `gsap.ticker.lagSmoothing(0)`. In-page anchors `a[href^="#"]` with a real id scroll through Lenis with `offset: -70`. Changing `prefers-reduced-motion` after start replaces the session. `?static` does not change live.

Header does not import GSAP. The header entrance (`#hdr` from `y: -80`, opacity 0, duration 1s, delay 0.3s) stays in `motion.ts`. The scrolled class `sc` is a React scroll listener in `Header.tsx`, removed on unmount. The theme button calls `toggleTheme()` and then `refreshMotion()`, which waits 50ms and refreshes the active session. If motion has not started, that refresh does nothing.

When motion is reduced, `html` gets class `rm`, every flow scene and grow panel gets class `on`, beam paths are opacity 0.7, the thread is fully drawn, and the thread dot is `display: none`. GSAP pinning and Lenis are not started. CSS class `.rm` also forces the reveal core and caption visible, hides the store card, sets the strike to 100%, and stacks flow and grow panels (`Reveal.css`, `Flow.css`, `Grow.css`).

When motion is allowed:

- Header: from `y: -80`, opacity 0, to rest, duration 1s, delay 0.3s.
- `.hr` (hero pill, heading, lead, phone, demo): from `y: 50`, opacity 0, blur 8px, stagger 0.1s, duration 1.1s, ease `power4.out`, delay 0.15s.
- `.x-aurora`: `yPercent: 20` scrubbed while `#j5-hero` goes from `top top` to `bottom top`.
- `.rv`: from `y: 60`, opacity 0, duration 1s, ease `power3.out`, when `top 88%` hits the element.
- Reveal, only `min-width: 1001px`: pin `.j5-rpin`, trigger `#j5-reveal`, `start: top top`, `end: +=1100`, `scrub: 1`, timeline below.
- Reveal, `max-width: 1000px`: play that timeline once when `#j5hub` reaches `top 70%`. No pin.
- Reveal timeline: strike `--sk` to 100% in 0.6s; `#j5store` to scale 0.5, opacity 0, blur 8px in 0.6s after 0.1s; `#j5core` opacity 1, scale 1, 0.7s, ease `back.out(1.6)`, overlap 0.3s; beam paths opacity 0 to 0.7, stagger 0.06s, 0.4s; arm chips scale 0 to 1, stagger 0.08s, 0.5s, ease `back.out(1.8)`; caption opacity 1 in 0.5s.
- Flow, only `min-width: 1001px`: pin `.j5-fpin`, trigger `#j5-flow`, `start: top top`, `end: +=2600`, scrub. Progress `p` sets the bar width to `p * 100%` and the step index to `min(6, floor(p * 7))`. That index is `.on`; earlier steps are `.done`.
- Flow, `max-width: 1000px`: every `.j5-fs` gets `.on` immediately. CSS also shows them stacked.
- `#udrop` at `top 65%` once: after 900ms, dispatch `joorweb-migrate`.
- `.j5-arm`, `.j5-badges .jw-badge`, `.j5-cogs`, `.u-drop,.u-calc`, `.u-wc`: from `y: 50`, opacity 0, stagger 0.08s, duration 0.9s, ease `power3.out`, start `top 88%`.
- `.u-wpanel`: from `rotateX: 18`, `y: 60`, opacity 0, perspective 1200, duration 1.2s, ease `power3.out`, start `top 85%`.

Thread (`motion.ts` plus `Thread.css`): an absolutely positioned SVG, `left: 0`, `top: 0`, `z-index: 0`, `pointer-events: none`. Sections and footer are `z-index: 1`. The path starts at the horizontal center, 40px above the hero’s bottom, then a cubic curve to alternating edges through the midpoint of every later section. Edge inset is 10px when `innerWidth <= 1000`, otherwise `max(24, (clientWidth - 1240) / 2 + 6)`. It ends at the footer’s top center. Base stroke `#ffffff0d`, width 2. Line uses the thread gradient, width 2.5, round cap, `drop-shadow(0 0 6px #c04cf2) drop-shadow(0 0 16px #c04cf288)`. The dot radius is 6, fill `#fff`, `drop-shadow(0 0 8px #ff3d7f) drop-shadow(0 0 18px #c04cf2)`. Scroll draws the line to 62% of the viewport height. Light theme lowers the line to opacity 0.6 and changes the shadows as in `Thread.css`.

Glow, `apps/website/src/components/Glow/Glow.tsx` and `Glow.css`: fixed 600×600 circle, `left: 0; top: 0`, radius 50%, `z-index: 1`, `mix-blend-mode: screen`, `radial-gradient(circle, #7c6cff22, transparent 60%)`, transform transition 0.25s. If `(hover: none)` is false, the pointer moves it by `translate(clientX - 300px, clientY - 300px)`. Light: `#a78bfa22` and `mix-blend-mode: multiply`.

## Assets

- Fonts listed above, under `apps/website/src/assets/fonts/` (woff2, woff, and ttf for weights 200, 300, 400, 500, and 700). CSS references those three formats. There is no 900 file.
- Vazirmatn is not loaded and is not vendored.
- Hero noise is not a file. `Hero.css` `.x-noise` is a 160×160 SVG data URL, `feTurbulence` `baseFrequency='.85'`, opacity 0.07. Light opacity 0.035.
- Emoji in the components are text, not image files.
- There is no favicon file in `apps/website`. A request for `/favicon.ico` 404s.
- The thread gradient stops are inline in `Thread.tsx`, not an image.
- Store-login art is not part of this app.

## 1. Preloader

`apps/website/src/components/Preloader/Preloader.tsx`, `Preloader.css`.

Fixed inset 0, `z-index: 999`, background `--bg`, grid centered. While `body` has `loading`, `overflow: hidden`. The mark is `ج` with class `lm big`, animation `pp` 1.2s infinite: at 50% `rotate(8deg) scale(1.08)` and `box-shadow: 0 0 60px #ff3d7f`. Bar 220×3, radius 3px, track `#ffffff14`, fill `--g`, width transition 0.15s. Percent is weight 500, color `--mut`, Persian digits plus `٪`.

The interval is 90ms. Each tick adds `random * 18 + 6`, capped at 100. Then 250ms, remove `loading`, add class `done`, tell `LandingPage` it is ready. `.done` sets `clip-path: inset(0 0 100% 0)` with transition `clip-path .9s cubic-bezier(.8, 0, .2, 1)`. After another 900ms the node unmounts. Reduced motion, including the boot script, removes `loading` immediately; the effect then unmounts the preloader without the interval. Light background of `#pre` is `#f7f7fb` and the track is `#1e1a4a14`.

## 2. Glow

Specified under Animation architecture. It is not a section. It stays mounted for the landing.

## 3. Header

`apps/website/src/components/Header/Header.tsx`, `Header.css`.

Fixed `top: 0; right: 0; left: 0`, `z-index: 50`, padding `12px 0`, transition 0.35s. After `scrollY > 30`, class `sc`: background `#07060dcc`, `backdrop-filter: blur(18px)`, bottom border `1px solid var(--line)`, padding `8px 0`. Row gap 34px. Logo links to `#`: mark `ج` plus the word `جوروب`.

Nav is `NavigationMenu` from `@joorweb/shared-ui`, label `اصلی`. Links still come from `navLinks`: `#j5-reveal` سیستم, `#j5-flow` جریان کالا, `#j5-arms` بازوها, `#j5-grow` مقیاس, `#u-mig` مهاجرت, `#u-wl` نمایندگی, `#pricing` تعرفه‌ها. The link gap is `--jw-navigation-menu-gap: 26px` on the `ul`. `nav` also sets `gap: 26px`, and the `nav` has one child, so that gap does not separate the links. Dark link color is `--jw-navigation-menu-foreground: #cfcbe8`. `.jw-navigation-menu a` beats `nav a`, so that variable is what paints the dark link. Light theme sets the same variable to `#3d3a5c` and also sets `[data-theme=light] nav a { color: #3d3a5c }`, which beats the shared selector. The underline stays a 2px `--g` bar in `Header.css`. A link click calls `onClick` and closes the menu. None of the links set `current`.

Actions gap 10px: glass link `ورود` with `href="#ورود"` and `preventDefault` (it does not navigate), neon link `شروع رایگان` to `#cta`, theme button, and `IconButton` `منو` with `icon="menu"` and the graphic `☰`. The glass and neon controls stay anchors because `Button` is not a link. The theme control stays a website button: `aria-label="تغییر تم"`, `title="تم روشن/تیره"`, dark `☀️`, light `🌙`. `IconButton` has no title and no tooltip prop, so that hover title would be lost. The theme click calls `toggleTheme()` and then `refreshMotion()`. Header does not import GSAP. Theme button is 40×40, radius 12px, border `#ffffff22`, background `#ffffff10`, and rotates 20deg on hover.

At `max-width: 1000px` the nav is `display: none` until `data-open="true"`, then a column under the header, background `#0d0b18f5`, padding 20px. The menu `IconButton` is `display: none` until that breakpoint. The glass `ورود` is hidden. At `max-width: 600px` the neon link is hidden too.

Light scrolled header: background `#ffffffcc`, border `#1e1a4a12`, shadow `0 8px 30px -12px #1e1a4a22`. Nav links `#3d3a5c`. Open mobile nav `#fffffff5`. Theme button white, border `#1e1a4a1c`, text `#17142e`, shadow `0 4px 14px -6px #1e1a4a33`.

## 4. Thread

Specified under Animation architecture. `apps/website/src/components/Thread/Thread.tsx` only draws the empty SVG; the path is computed.

## 5. Hero

`apps/website/src/components/Hero/Hero.tsx`, `Hero.css`, copy in `apps/website/src/content/landing-document.ts` `heroScenes`.

Section `#j5-hero` classes `x-hero j5-hero`. `min-height: 100vh`, flex center, overflow hidden, padding `110px 0 70px`. A bottom fade is `::after`, height 200px, `linear-gradient(transparent, var(--bg))`.

Aurora is `inset: -20%`, blur 90px, opacity 0.75. Three circles animate `xa` for 18s: at 33% `translate(8vw, 6vh) scale(1.15)`, at 66% `translate(-6vw, -4vh) scale(.9)`. Sizes and colors: 46vw `#4f46e5` at `top: 5%; left: 5%`; 38vw `#c0127a` at `bottom: 5%; left: 35%`, delay -6s; 30vw `#7c3aed` at `top: 10%; right: 5%`, delay -12s, opacity 0.6. Light aurora opacity 0.45 and the three fills become `#a5b4fc`, `#f9a8d4`, `#c4b5fd`.

Grid `.x-hgrid`: columns `1fr 1.08fr`, gap 50px, then `.j5-hero .x-hgrid` sets `1fr 1.1fr` from 1001px up. Copy, in DOM order, which is the start side in RTL:

- Pill: `✦ سیستم یکپارچهٔ مدیریت کسب‌وکار · با دستیار هوشمند`
- Line `کل کسب‌وکارت روی یه سیستم.`
- Gradient line `فقط بگو چی می‌خوای.`
- Lead: `حسابداری، انبار، فروش، بازاریابی و سفارش‌ها روی یک دادهٔ مشترک؛ و یه دستیار که با صدا یا چت همه‌ش رو برات انجام می‌ده.`
- `PhoneForm` button `شروع رایگان`
- Muted: `۱۴ روز رایگان · مهاجرت رایگان · بدون کارت بانکی`

Demo `.x-demo.u-demo`: grid `1fr 200px` (the later `.u-demo` rule replaces an earlier `1fr 210px`). Console radius 30px, padding 18px, `min-height: 420px`, background `linear-gradient(160deg, #ffffff17, #ffffff06)`, border `1px solid #ffffff26`, blur 24px, shadow `0 50px 100px -30px #000, inset 0 1px 0 #ffffff33, 0 0 80px -30px #c04cf2`. Head gap 12px, bottom border `#ffffff14`, padding-bottom 14px. Avatar 42px conic gradient `#7c6cff, #ff3d7f, #c04cf2, #7c6cff`, spin 4s linear. Inner disc 30px, `#120f22`, `inset 0 0 12px #c04cf2`. Title `دستیار جوروب`. Status starts `آنلاین · آماده`, 12px, `--mut`. Twenty-two wave bars, 3px wide, radius 3px, fill `--g`. Scripted height, every 110ms: `4 + abs(sin(time / 180 + index * 0.7)) * amplitude * random`, amplitude 3 idle, 16 while the assistant is marked speaking, 26 if voice mode is also on.

Messages max-width 88%, padding `11px 15px`, radius 18px, 14px, line-height 1.9, enter `xin` 0.45s `cubic-bezier(.2, .8, .2, 1)` from `translateY(12px) scale(.97)`. User bubble (`.me`) aligns `flex-start`, background `--g`, bottom-right radius 6px, shadow `0 10px 30px -10px #c04cf2`. Assistant (`.ai`) aligns `flex-end`, background `#ffffff12`, border `#ffffff1c`, bottom-left radius 6px. Pending dots are 6px, `@keyframes xd` 1s, second and third delayed 0.15s and 0.3s. Voice label is 11px, opacity 0.8: `🎙 پیام صوتی`.

Input radius 18px, padding 8px, background `#0007`, border `#ffffff1a`. Placeholder color is `--mut` until typing, then the span is inline `#fff`. Mic 44×44, background `#ffffff14`. Voice mode paints the mic with `--g`, shadow `0 0 0 6px #ff3d7f33, 0 0 30px #ff3d7f`, a 2px `#ff3d7f` ring that scales to 1.4 and fades (`pl2`, 1.4s), and the console glow becomes `0 0 120px -20px #ff3d7f`.

Action column width is the 200px track, gap 12px, min-height 300px. Card padding 14px, radius 20px, 13px type, background `linear-gradient(160deg, #1c1735e6, #0f0c1ee6)`, border `#ffffff1f`, shadow `0 20px 40px -20px #000`. Enter `xact` 0.6s from `translateX(-30px) rotate(-3deg) scale(.9)` and blur 6px. Leave `xout` 0.4s to `translateY(-14px)` and blur 4px. Check disc 20px, `#22c55e`.

Scene timing in `Hero.tsx`, after a 1300ms wait: type the question at 38ms per character, or 22ms in voice mode; pause 350ms; show the user message; show a pending reply for 1300ms with status `در حال انجام…`; then the answer and cards staggered by 380ms; hold `1200 + acts.length * 380` ms; status returns; pause 3200ms; next scene. Reduced motion shows only the first scene, already typed. The four scenes and their result lines are `heroScenes` in `apps/website/src/content/landing-document.ts`.

Light console: `linear-gradient(160deg, #ffffffe6, #ffffffb8)`, border `#fff`, shadow `0 1px 0 #fff inset, 0 40px 90px -40px #5b4bd666, 0 0 0 1px #7c6cff1a`, blur 18px, text `#17142e`. Voice shadow `0 40px 90px -30px #e5266e66, 0 0 0 2px #e5266e33`. Assistant bubble `#f1effb` / border `#1e1a4a10`. Dots `#7c6cff`. Input `#f4f3fa`. Mic white. Cards `#ffffffeb`, shadow `0 18px 40px -20px #3b2fa055, 0 0 0 1px #1e1a4a0d`.

## 6. Reveal

`apps/website/src/components/Reveal/Reveal.tsx`, `Reveal.css`. Section `#j5-reveal`. Pin wrapper min-height 100vh, padding `90px 0 40px`. Tag `بیشتر از چیزی که فکر می‌کنی`. Title `جوروب فقط یک فروشگاه‌ساز نیست`, with `فقط یک فروشگاه‌ساز` in `#cfcbe8` and `نیست` in the text gradient. The strike is a 4px bar, `right: 0`, `top: 55%`, radius 2px, `#ff3d7f`, `box-shadow: 0 0 12px #ff3d7f`, width `--sk` (0 until motion).

Hub `min(760px, 94vw)` by `min(470px, 58vh)`, margin-top 10px. Six arms from `revealArms`. Angle degrees are `-90 + index * 60`. Position percent is `50 + 40 * cos` and `50 + 40 * sin`. Derived positions: (50, 10), (84.6, 30), (84.6, 70), (50, 90), (15.4, 70), (15.4, 30). Hues are 260, 200, 330, 300, 150, 280. Beams are quadratic curves in a 100×100 viewBox, stroke the thread gradient, width 1.5, dash `4 5`, opacity 0.7, animation `umd` 1.6s shifting the dash offset by -14. Initial CSS hides the core (`opacity: 0; scale: .3`) and the caption.

Store card, before the timeline removes it: padding `24px 36px`, radius 26px, `linear-gradient(150deg, #ffffff14, #ffffff05)`, border `#ffffff26`, blur 12px. Emoji 40px, name 22px `فروشگاه‌ساز`, small `--mut`: `جایی که بقیه تموم می‌شن…`.

Core 130×130 circle: `radial-gradient(circle at 35% 30%, #fff, #c4b5fd 18%, #7c3aed 48%, #3b0764 85%)`, shadow `0 0 70px #7c3aed, 0 0 150px #c0127a77`. Letter `ج` is 46px, weight 700, `text-shadow: 0 0 18px #fff`. Caption `دستیار هوشمند` is 11px. The line under the hub is `clamp(16px, 1.8vw, 22px)`, color `#cbc6e6`: `…جوروب تازه شروع می‌شه: شش بازو، یک داده، یک دستیار.` The bold part is `#fff`.

Arm chip: padding `10px 16px`, radius 18px, gap 10px, `linear-gradient(150deg, #1d1838f0, #100d1ff0)`, border `#ffffff22`, shadow `0 18px 40px -16px #000, 0 0 30px -10px hsl(var(--h) 80% 55%)`. Icon tile 40×40, radius 13px, 20px, `linear-gradient(145deg, hsl(var(--h) 80% 55%), hsl(calc(var(--h) + 30) 75% 33%))`. Name 15px. Detail 11px `--mut`. The six labels are مالی و حسابداری, انبار, فروش, بازاریابی, سفارش‌ها, دستیار, with the detail strings in `revealArms`.

At `max-width: 1000px` the hub is 520px tall, chips shrink, details hide, core is 96px and its letter 34px. Short wide screens use hub height 300px and title 30px.

## 7. Flow

`apps/website/src/components/Flow/Flow.tsx`, `Flow.css`. Section `#j5-flow`. Pin wrapper min-height 100vh, padding `90px 0 40px`. Grid `.8fr 1.2fr`, gap 50px. Tag `ستون فقرات جوروب`. Title class `ttl l`: `یه بار تعریف کن؛ بقیه‌ش خودکاره`.

Seven steps, Persian counter (`counter(s, persian)`), 15px, color `#6f6c88`, padding `7px 10px`, radius 12px. The number disc is 28px, border `#ffffff22`. `.done` text `#cfcbe8`, disc `#ffffff14`. `.on` text `#fff`, row `#ffffff0a`, disc `--g` with `box-shadow: 0 0 18px #c04cf2`. Bar height 4px, track `#ffffff10`, fill `--g`. Labels are the `flowSteps` array: پست اینستاگرام, ورود به سیستم و انبار, انتشار در همه‌جا, فروش و همگام‌سازی موجودی, سند حسابداری IFRS, پیگیری سفارش تا تحویل, گزارش مالی.

Scene card padding 30px, radius 30px, background `linear-gradient(160deg, #1a1630f2, #0d0b19f2)`, border `#ffffff1a`, shadow `0 40px 80px -30px #000, 0 0 80px -40px #c04cf2`. Hidden scenes are opacity 0, `translateY(30px) scale(.97)`, transition 0.55s `cubic-bezier(.2, .8, .2, 1)`. Kicker color `#ff7aa8`. Scene copy, in order:

1. `۱ · منبع` / `یه پست اینستاگرام گذاشتی`. Tile 90×90, radius 14px, emoji 44px, `linear-gradient(135deg, #f9ce34, #ee2a7b, #6228d7)`. Account `@khane.kafsh`. Caption `کفش چرم مشکی دست‌دوز 🖤 سایز ۳۹ تا ۴۴ · ۲,۴۵۰,۰۰۰ ت`. User bubble `🎙 «این پست رو به محصولات اضافه کن، ۳۰ تا موجودی داریم»`.
2. `۲ · سیستم و انبار` / `کالا خودکار ساخته شد`. Rows: نام کفش چرم مشکی دست‌دوز, تنوع ۶ سایز, قیمت ۲,۴۵۰,۰۰۰ ت, انبار تهران `+۳۰` in `#86efac`, روش ارزیابی میانگین موزون.
3. `۳ · انتشار` / `همه‌جا، با توضیح مخصوص همون‌جا`. Five tiles, auto-fill min 150px: دیجی‌کالا, ترب, باسلام, تلگرام و بله, سایت, with the sentences in the component. Each name is followed by a green `✓` from CSS.
4. `۴ · فروش` / `یه فروش؛ موجودی همه‌جا به‌روز`. Event `🛒 فروش از باسلام · سایز ۴۲ × ۱` on `#ffffff0c`, border `#c04cf255`. Chips `سایت ۲۹`, `دیجی‌کالا ۲۹`, `ترب ۲۹`, `باسلام ۲۹`, `انبار ۲۹`. Chip is 13px, padding `6px 12px`, radius 99px, background `#22c55e14`, border `#22c55e44`, text `#bbf7d0`, with a 9px `#22c55e` dot. On `.on` they pop from `scale(.6)`, delays 0, 0.1, 0.2, 0.3, 0.4s.
5. `۵ · حسابداری` / `سند استاندارد، بدون دخالت تو`. Table 14px. Headers شرح, بدهکار, بستانکار. Rows: حساب‌های دریافتنی 2,450,000 / blank; درآمد فروش blank / 2,450,000; بهای تمام‌شدهٔ کالا 1,320,000 / blank; موجودی کالا blank / 1,320,000. Note `سند نمونه · مطابق IFRS` in `#7d7a96`, 12px.
6. `۶ · سفارش` / `پیگیری خودکار تا در خونهٔ مشتری`. Steps ثبت, بسته‌بندی, تحویل به پست are `.ok` (`#bbf7d0`, disc `#22c55e`). در مسیر is `.cur` (`#fff`, disc `--g`, border `#fff`, shadow `0 0 16px #ff3d7f`, animation `uorb` 1.5s to `0 0 70px #c04cf2, 0 0 140px #ff3d7f77`). تحویل is idle. Disc 18px on `#1d1838`, border `#ffffff2a`. Assistant bubble `پیامک کد رهگیری برای مشتری فرستاده شد ✉️`. Bubbles: me uses `--g` and `margin-left: auto`; ai uses `#ffffff10`, border `#ffffff1a`, `margin-right: auto`.
7. `۷ · گزارش` / `سود و زیان، همون لحظه`. Four cells: فروش ۲.۴۵م, بهای کالا ۱.۳۲م, هزینه ارسال ۰.۱۸م, سود این سفارش ۰.۹۵م. The profit cell is `linear-gradient(145deg, #22c55e33, #22c55e0a)`, border `#22c55e55`, number `#86efac`. Note `اعداد نمونه هستند.`

Below 1000px the step list and bar are `display: none` and every scene is shown in normal flow with 14px bottom margin. Light scene, step, chip, and table colors are the `[data-theme=light]` block in `Flow.css`.

## 8. Arms

`apps/website/src/components/Arms/Arms.tsx`, `Arms.css`. Section `#j5-arms` uses `.sec`. Tag `شش بازو، یک داده`. Title `هر بخش، کامل و حرفه‌ای`.

Bento is 3 columns, gap 18px, then 2 columns at 1000px and 1 at 600px. Card min-height 230px, padding 24px, radius 26px, `linear-gradient(160deg, #16132a, #0e0c19)`, border `var(--line)`. Hover border `#c04cf255`. A radial `#c04cf224` follows `--mx`/`--my` at 380px and fades in over 0.3s. The sixth card adds `radial-gradient(ellipse at 0 100%, #c04cf233, transparent 60%)`. Icon tile 50×50, radius 15px, 24px, `linear-gradient(135deg, #6d5df533, #ff3d7f33)`, border `#ffffff1c`, margin-bottom 12px. Body 14px `--mut`.

Cards:

1. مالی و حسابداری. `حسابداری کامل مطابق IFRS؛ سود و زیان لحظه‌ای.` Six bars, height 60px row, fills `45% 60% 52% 74% 68% 90%`, `linear-gradient(#ff3d7f, #6d5df5)`, radius `6px 6px 2px 2px`, animation `j5b` 3s, odd bars delayed 0.6s, scaleY 0.75 at 50%.
2. انبار. `موجودی لحظه‌ای، چند انبار، ارزیابی FIFO و میانگین موزون.` Number starts at 29, Persian digits, 44px gradient text. Every 2200ms it drops by 1 until 21, then returns to 29, and class `flash` scales it to 1.2 for 300ms. Caption `کفش مشکی · لحظه‌ای`.
3. فروش. `سایت اختصاصی + دیجی‌کالا، ترب، باسلام.` Chips سایت, دیجی‌کالا, ترب, باسلام. Class `j5-live` blinks each for 2.4s, delays 0, 0.6, 1.2, 1.8s, shadow `0 0 18px #22c55e88`.
4. بازاریابی. `اینستاگرام، تلگرام و بله از یک جا.` Three pills `📸 ۱۰:۰۰`, `✈️ ۱۰:۰۵`, `💬 ۱۰:۱۰`, flex 1, padding 8px, radius 12px, background `#ffffff0a`, border `#ffffff14`, 13px, blink 3s with delays 0, 1s, 2s.
5. سفارش‌ها. `پیگیری خودکار هر سفارش تا تحویل.` Track height 6px, `#ffffff12`, margin-top 24px. Disc 26px, `--g`, shadow `0 0 16px #ff3d7f`, contains `🚚`, animation `j5go` 4s from `right: 0` to `right: calc(100% - 26px)` at 80%.
6. دستیار هوشمند. `صفر تا صد پنل رو با صدا یا چت مدیریت می‌کنه.` Sixteen bars, 3px wide, `#c4b5fd`, rest height 30%, animation `xvw` 1s to height 100%. Odd delayed 0.3s, every third delayed 0.55s.

Reduced motion freezes the stock number at 29. Light card colors are in `Arms.css`.

## 9. Standards

`apps/website/src/components/Standards/Standards.tsx`, `Standards.css`. Section `#j5-std`. `Badge` texts `IFRS`, `FIFO`, `میانگین موزون`: padding `8px 20px`, radius 99px, border `#c4b5fd55`, background `#7c6cff14`, weight 700, letter-spacing 1px, shadow `0 0 30px -10px #7c6cff`, gap 12px. Dark `.j5-badges .jw-badge` sets `--jw-badge-background` and `--jw-badge-border`. It does not set `--jw-badge-foreground`. `Badge.css` reads `color: var(--jw-badge-foreground)` with no fallback. Light theme sets `--jw-badge-foreground: #4c1d95` and `color: #4c1d95`. Title `حسابداری استاندارد، نه تقریبی`.

Panel padding 26px, radius 30px, columns `.9fr 1.1fr`, gap 20px, the shared dark card gradient and `var(--line)`. Lots: `خریدهای انبار`, then `بچ ۱` `۱۰ عدد × ۱۰۰ هزار ت` and `بچ ۲` `۱۰ عدد × ۱۲۰ هزار ت`. Lot row padding `12px 16px`, radius 14px, background `#ffffff08`, border `#ffffff12`, 14px. Batch prices are `#a5b4fc` and `#f9a8d4`. Slider label `تعداد فروش`, default 15, min 1, max 20, `accent-color: #c04cf2`, `direction: rtl`. Output weight 700, `#fff`.

FIFO label `FIFO · اولین صادره از اولین وارده`. Weighted label `میانگین موزون`. Numbers are `fa(units * 1000) + ' ت'` from `cogsLabel`. The model is the first 10 units at 100 and the rest at 120 for FIFO, and every unit at 110 for the average. Bars are 10px tall, radius 5px, track `#ffffff10`. FIFO segments `#818cf8` and `#f472b6` as shares of 20. Average is one `linear-gradient(90deg, #818cf8, #f472b6)` at `quantity / 20`. The note is 14px `#cfcbe8`. At quantity 15 it states the absolute difference and `قیمت میانگین: ۱۱۰ هزار ت`. At a zero difference, which the formula does not hit inside 1–20 after the first 10, the other sentence is `هر دو روش اینجا نتیجهٔ یکسان دارن.` Footer note, centered: `مثال آموزشی؛ روش ارزیابی در تنظیمات انبار انتخاب می‌شه.`

## 10. Grow

`apps/website/src/components/Grow/Grow.tsx`, `Grow.css`. Section `#j5-grow`. Tag `با تو بزرگ می‌شه`. Title `از یه مغازه تا مرکز تولید`.

Tabs are a centered pill, padding 6px, radius 18px, background `#ffffff08`, border `var(--line)`, margin-bottom 26px. Button padding `10px 18px`, radius 14px, color `#cfcbe8`. `.on` is `--g`, text `#fff`, shadow `0 8px 24px -8px #c04cf2`. An empty `i#j5tabi` is in the DOM and has no CSS. Labels: `🏪 فروشگاه کوچک`, `🏬 فروشگاه بزرگ و چندشعبه`, `🏭 مرکز تولید`.

Panel padding 30px, radius 30px, two columns, gap 24px, the dark card gradient. Inactive panels are opacity 0 and `translateY(20px)`, transition 0.5s, stacked in one grid cell. Checks are `#ff7aa8`. Node 96×96, radius 24px, emoji 34px, background `#ffffff0a`, border `#ffffff1c`, shadow `0 0 30px -10px #7c6cff`, caption 12px `#cfcbe8`. `.big` is 140×140 and 54px.

Tab 0 list: سایت + اتصال به مارکت‌پلیس‌ها; یک انبار با موجودی لحظه‌ای; حسابداری ساده‌شده با گزارش سود; دستیار برای کارهای روزمره. Node `🏪` / مغازه.

Tab 1 list: چند شعبه و چند انبار با انتقال بین انبارها; مراکز هزینه برای هر شعبه; نقش‌ها و دسترسی کارکنان; گزارش تلفیقی همهٔ شعبه‌ها. Nodes مرکزی, شعبه ۱, شعبه ۲, انبار.

Tab 2 list: فرمول ساخت (BOM) و مواد اولیه; چند انبار: مواد، در جریان ساخت، محصول; بهای تمام‌شدهٔ تولید و مراکز هزینه; کسر خودکار مواد اولیه با هر تولید. Node `👟` / کفش, then chips `چرم ۰.۸ م²`, `زیره ۱`, `نخ ۱۲ م`, `بند ۲`. Chip padding `6px 12px`, radius 10px, background `#7c6cff1a`, border `#7c6cff44`, 13px.

Reduced motion shows every panel in normal flow.

## 11. Migration

`apps/website/src/components/Migration/Migration.tsx`, `Migration.css`, trigger in `motion.ts`. Section `#u-mig`. Tag `مهاجرت بی‌دردسر`. Title `از حسابداری فعلیت بیا؛ دستیار منتقلش می‌کنه`.

Comparison table sits in a radius-26px frame, background `#0e0c19`, border `var(--line)`, horizontal scroll, min table width 560px. Cells padding `14px 18px`, `text-align: right`, border `#ffffff0b`. Header 14px weight 500 `--mut`. The جوروب column, header and cells, is `linear-gradient(90deg, #7c6cff12, #c04cf21a)`, header `#fff` weight 700. Row hover `#ffffff05`. Status discs 22px. Yes `#22c55e` / `#fff`. No `#ef444433` / `#fca5a5`. Partial `#f59e0b33` / `#fcd34d`.

| قابلیت | حسابداری فعلیت | جوروب |
| --- | --- | --- |
| اتصال به فروشگاه آنلاین | ✕ جدا / افزونه | ✓ داخلی |
| انبار همگام با همهٔ کانال‌ها | ✕ ورود دستی | ✓ لحظه‌ای |
| دیجی‌کالا، ترب، باسلام | ✕ | ✓ یکپارچه |
| اینستاگرام، تلگرام، بله | ✕ | ✓ یکپارچه |
| دستیار صوتی و چتی | ✕ | ✓ روی کل پنل |
| اسناد خودکار از فروش | ~ نیمه‌خودکار | ✓ خودکار |
| هزینه | چند اشتراک جدا | یک اشتراک |

Below, two columns, gap 22px. Both cards padding 26px, radius 30px, the dark card gradient. The file chip is `پشتیبان_حسابداری.xlsx`, `۴.۸ مگابایت · نمونه`, padding `10px 16px`, radius 16px, background `#1f7a4a33`, border `#22c55e55`. Drop zone padding 22px, radius 20px, dashed 2px `#ffffff26`. Title `فایل پشتیبان یا اکسل رو اینجا بنداز`. Subtitle `یا فایل نمونه رو بکش و رها کن`. Over or running: border `#c04cf2`, background `#c04cf212`, inset shadow `0 0 40px -10px #c04cf2`. Steps are 14px `#6f6c88`, disc 18px border `#ffffff26`. Active text `#fff`, disc border `#c04cf2` with a transparent top and a 0.7s spin. Done text `#bbf7d0`, disc `#22c55e`. Progress track 6px `#ffffff10`, fill `--g`, width transition 0.5s. Note `شبیه‌سازی؛ فایلی آپلود نمی‌شه. اعداد نمونه‌اند.`

The five steps are خواندن فایل; شناسایی ۱,۲۴۰ کالا و تنوع; انتقال ۳۸۰ مشتری; تبدیل ۵,۶۰۰ سند حسابداری; همگام‌سازی موجودی با کانال‌ها. Each takes 750ms, or 0 when reduced. Progress during a step is `(index + 0.5) / 5 * 100`, then 100. Success title `✓ مهاجرت کامل شد` and subtitle `دستیار: «همه‌چیز منتقل شد؛ از فردا فقط با من حرف بزن!»`. After 6000ms it resets, except in reduced motion, which runs once and stays complete. Scroll trigger and click or drop start it. A dropped file replaces the displayed name. Nothing is uploaded.

Calculator title `چقدر صرفه‌جویی می‌کنی؟` with `(تخمینی)` at 13px weight 400. Sliders `accent-color: #c04cf2`, `direction: rtl`. Defaults and ranges: tools 5 (1–12), cost 400 (50–2000 step 50), hours 3 (0–10 step 0.5), rate 200 (50–1000 step 50). Outputs float left, weight 700. Formula: `max(0, tools * cost - 590 + hours * 26 * rate * 0.8)`, shown as millions with one decimal via `fa`, times 12 for the year. Hours are `round(hours * 26 * 0.8)`. Result cells padding 12px, radius 16px, background `#ffffff08`. The first cell is `linear-gradient(145deg, #22c55e2a, #22c55e08)`, border `#22c55e55`. Labels: صرفه‌جویی ماهانه, صرفه‌جویی سالانه, زمان آزادشده در ماه. Footnote `* تخمین بر اساس پلن حرفه‌ای (۵۹۰ هزار تومان) و ۸۰٪ کاهش کار دستی.`

## 12. White Label

`apps/website/src/components/WhiteLabel/WhiteLabel.tsx`, `WhiteLabel.css`, brands in `apps/website/src/content/landing-document.ts`. Section `#u-wl`. The section sets `--wb` and `--wb2` from the active brand. Tag `پنل نمایندگی White-label`. Title `جوروب رو با برند خودت بفروش`.

Grid `1.2fr .8fr`, gap 26px. Brand buttons: padding `7px 12px`, radius 12px, 13px, border `#ffffff1c`, background `#ffffff08`. The 14px dot uses the brand’s first color. `.on` border is that color and the background is `color-mix(in srgb, var(--c) 18%, transparent)`. Custom label: text field width 120px, padding `5px 10px`, radius 10px, background `#ffffff0a`, border `#ffffff1c`; color input 30×30, border 0. Default custom color `#e5357f`. Placeholder `اسم برند`. Empty name becomes `برند من`, logo is the first two non-space characters, domain `panel.mybrand.ir` or `panel.brand.ir`, and the second gradient stop is the chosen hex plus `aa`.

Presets, in order, first color then second, then domain:

| Name | Logo | Colors | Domain |
| --- | --- | --- | --- |
| نیلوفر شاپ | نش | `#7c6cff`, `#c04cf2` | `panel.niloofar.shop` |
| آریا وب | آو | `#0ea5e9`, `#22d3ee` | `my.aryaweb.ir` |
| پارسه کامرس | پک | `#f59e0b`, `#ef4444` | `app.parseh.co` |
| سبزینه | سب | `#10b981`, `#84cc16` | `panel.sabzineh.ir` |

Those hex values are sample brand colors inside this section. They are not the shared token palette.

The panel radius is 24px, background `#0d0b18`, border `color-mix(in srgb, var(--wb) 45%, transparent)`, shadow `0 40px 90px -30px #000, 0 0 90px -30px var(--wb)`. Bar padding `14px 18px`, `linear-gradient(90deg, color-mix(in srgb, var(--wb) 35%, #0d0b18), #0d0b18)`. Logo tile 36×36, radius 11px, 14px, `linear-gradient(135deg, var(--wb), var(--wb2))`. Domain is 12px, `direction: ltr`, `margin-right: auto`, background `#ffffff0a`, padding `3px 10px`, radius 8px. Body columns `150px 1fr`, min-height 280px. Aside padding 12px, `border-left: 1px solid #ffffff10`, items 13px `#cfcbe8`, padding `8px 10px`, radius 10px. Active item `color-mix(in srgb, var(--wb) 25%, transparent)` and `#fff`. Items: داشبورد (on), مشتری‌ها, اشتراک‌ها, دامنه‌ها, تنظیمات برند.

Metrics, 12px padding, radius 14px, background `#ffffff08`, label 11px: مشتری فعال ۱۲۸, درآمد اشتراک ماه ۷۶م, تمدید ۹۴٪. The number is 20px, `color-mix(in srgb, var(--wb) 60%, #fff)`. Chart height 110px, gap 8px, eight bars at 35%, 48%, 44%, 60%, 72%, 68%, 86%, 95%, radius `8px 8px 3px 3px`, `linear-gradient(var(--wb2), var(--wb))`. Button `+ ساخت فروشگاه برای مشتری`, padding `9px 16px`, radius 12px, background `var(--wb)`, 13px weight 700. Changing brand adds class `flip` for 0.6s: at 40% `blur(4px) saturate(2) scale(.985)`. Auto-advance is 3500ms until the visitor picks a brand or types. Reduced motion does not auto-advance. Note `برندها و اعداد نمونه هستند.`

Feature cards, 2 columns, gap 12px, padding 18px, radius 22px, the dark card gradient. Hover border `#c04cf266` and `translateY(-4px)`, transition 0.3s. Emoji 26px. Body 13px `--mut`.

- درآمد اشتراک. `قیمت‌گذاری با خودت؛ هر ماه از تمدید مشتری‌ها درآمد داشته باش.`
- دامنهٔ اختصاصی. `پنل و فروشگاه‌ها روی دامنهٔ تو، با SSL خودکار.`
- پنل مدیریت مشتری. `ساخت فروشگاه، مدیریت پلن‌ها و پشتیبانی همه از یک جا.`
- برند تو، همه‌جا. `لوگو، رنگ، ایمیل و پیامک‌ها با اسم خودت؛ اسمی از جوروب نیست.`

`PhoneForm` button `نماینده شو` spans both columns (`.u-wform` sets `grid-column: 1 / -1` and `max-width: none`). At 600px the fake sidebar is `display: none` and the cards become one column.

## 13. Pricing

`apps/website/src/components/Pricing/Pricing.tsx`, `Pricing.css`, plans in `apps/website/src/content/landing-document.ts`. Section `#pricing`. Title `تعرفه به اندازهٔ کسب‌وکارت`. Toggle row margin `-20px 0 50px`, gap 14px. Labels ماهانه and سالانه. The yearly `Badge` `۲ ماه رایگان` is 12px, background `#22c55e22`, text `#4ade80`, padding `2px 8px`, radius 8px. Switch 58×30, radius 99px, border `#ffffff26`, background `#ffffff10`. Knob 22px, `top: 3px; right: 4px`, `--g`. `.on` moves it to `right: 30px`.

The `Switch` label `تغییر دوره` is the button text. `Pricing.css` sets `color: transparent` and `--jw-switch-foreground: transparent`, so the words are not painted. The 22px knob is `.tog .jw-switch::before` in that file. Shared `Switch.css` does not draw a thumb. `.plans` would be 3 columns. This section also has `.j5-plans`, which sets 4 columns and card padding `28px 22px`. Gap 22px. Card radius 28px, `linear-gradient(160deg, #16132a, #0e0c19)`, border `var(--line)`. Hover radial is 400px `#c04cf22a`. Name 22px. Description `--mut`. Price margin `18px 0`. The four-column price is 28px weight 700. The unit `تومان / ماه` or `تومان / سال` is `--mut` with `margin-right: 6px`. Features  `#ddd8f5`, check `#ff7aa8` with `margin-left: 10px`. Button is full width, `انتخاب پلن`, linking to `#cta`. The hot plan uses glass or neon: hot is neon.

Yearly price is the monthly number times 10, then `moneyThousands`. Monthly numbers are 390, 890, 1890, and 3490, rendered as `۳۹۰٬۰۰۰` and so on.

| Plan | Description | Monthly source number | Features | Hot |
| --- | --- | --- | --- | --- |
| فروشگاه کوچک | مغازه و پیج اینستاگرامی | 390 | سایت + ۳ کانال فروش; یک انبار; حسابداری و گزارش سود; دستیار هوشمند | no |
| فروشگاه حرفه‌ای | محبوب‌ترین | 890 | همهٔ کانال‌ها و شبکه‌ها; چند انبار، FIFO و میانگین موزون; حسابداری کامل IFRS; پیگیری خودکار سفارش | yes |
| چندشعبه | فروشگاه بزرگ | 1890 | شعب و مراکز هزینه; نقش‌ها و دسترسی‌ها; گزارش تلفیقی; پشتیبانی اختصاصی | no |
| مرکز تولید | کارگاه و کارخانه | 3490 | BOM و مواد اولیه; بهای تمام‌شدهٔ تولید; انبار مواد و محصول; راه‌اندازی همراه کارشناس | no |

Hot card: `radial-gradient(ellipse at 50% 0, #ff3d7f44, transparent 60%), linear-gradient(160deg, #2a1450, #150c2a)`, border `#c04cf288`, shadow `0 0 80px -20px #c04cf2`, padding `44px 34px` before the `.j5-plans` padding override. The badge `پیشنهاد ما` is absolute `top: 18px; left: 18px`, `--g`, 12px weight 700, padding `4px 12px`, radius 99px. Note, centered: `قیمت‌ها نمونه هستند.`

At 1100px the grid is 2 columns. At 600px it is 1. Light hot card is `radial-gradient(ellipse at 50% 0, #ff3d7f55, transparent 60%), linear-gradient(160deg, #3b1d8f, #5b2bd6)`, text `#fff`, border `#a78bfa`, shadow `0 40px 80px -30px #6d28d9`. Its muted text is `#ddd6fe`.

## 14. FAQ

`apps/website/src/components/Faq/Faq.tsx`, `Faq.css`, pairs in `apps/website/src/content/landing-document.ts` `faqs`. Section `#faq`. The wrap also has `.narrow` (820px). Title `سؤالات متداول`.

Row radius 18px, margin-bottom 12px, background `#110f1c`, border `var(--line)`. Open border `#c04cf266`. Button padding `20px 24px`, weight 700, `text-align: right`, color `#fff`, space-between. The plus is 24px `#ff7aa8` and rotates 45deg when open. The answer max-height animates over 0.4s to the measured `scrollHeight`. Answer padding `0 24px 20px`, color `--mut`.

Questions and answers, in order:

1. جوروب فقط فروشگاه‌سازه؟ نه؛ یک سیستم یکپارچهٔ مدیریت کسب‌وکاره: حسابداری، انبار، فروش، بازاریابی و سفارش‌ها روی یک داده، با یک دستیار هوشمند.
2. حسابداریش استاندارده؟ بله؛ اسناد مطابق IFRS ثبت می‌شن و موجودی با FIFO یا میانگین موزون ارزیابی می‌شه.
3. از نرم‌افزار حسابداری فعلیم چطور بیام؟ فایل پشتیبان یا اکسل رو بده؛ دستیار کالاها، مشتری‌ها و اسناد رو منتقل می‌کنه. مهاجرت رایگانه.
4. برای تولیدی هم مناسبه؟ بله؛ فرمول ساخت (BOM)، مواد اولیه، چند انبار و مراکز هزینه پشتیبانی می‌شه.
5. می‌تونم با برند خودم بفروشمش؟ بله؛ پنل نمایندگی White-label با دامنه، لوگو و رنگ خودت.
6. دستیار واقعاً کار انجام می‌ده یا فقط جواب می‌ده؟ کار انجام می‌ده: سفارش خرید، انتشار محصول، تخفیف، گزارش و… با تأیید تو.

The title and each row have class `rv`, so they use the scroll fade in Motion.

## 15. CTA

`apps/website/src/components/Cta/Cta.tsx`, `Cta.css`. Section `#cta`, also `.sec`, so the band has the section padding and the card is inside `.wrap`. Card class `ctab tilt rv`: radius 40px, padding `90px 30px`, `text-align: center`, overflow hidden, `linear-gradient(135deg, #1a0b33, #0e0b1d)`, border `1px solid #c04cf244`. Hover radial 400px `#c04cf22a`. The glow is 700×400, centered, `radial-gradient(ellipse, #ff3d7f55, #6d5df544 40%, transparent 70%)`, blur 30px, animation `cg` 6s, scale 1.2 at 50%.

Heading `کل کسب‌وکارت روی یه سیستم. فقط بگو چی می‌خوای.` at `clamp(28px, 4.4vw, 56px)`. Paragraph `#cbc6e6`, margin `10px 0 30px`: `۱۴ روز رایگان، مهاجرت رایگان، بدون قرارداد.` Phone form is centered, button `شروع رایگان`.

Light card: `linear-gradient(135deg, #2a1470, #5b21b6 55%, #9d174d)`, text `#fff`, border `#a78bfa`, shadow `0 50px 100px -40px #6d28d9`. Its phone field stays light-on-dark: background `#ffffff1f`, border `#ffffff40`, input `#fff`, placeholder `#e9e5ff`, paragraph `#ede9fe`.

## 16. Footer

`apps/website/src/components/Footer/Footer.tsx`, `Footer.css`. Top border `var(--line)`, padding `80px 0 24px`, text `--mut`, background `radial-gradient(ellipse at 50% 0, #6d5df51a, transparent 60%)`. Grid `1.6fr 1fr 1fr 1fr 1.4fr`, gap 30px. Then 2 columns at 1000px and 1 at 600px.

Column 1: logo, then `سایت‌ساز فروشگاهی جوروب؛ ساده‌ترین راه برای فروش آنلاین در ایران.` Social row margin-top 16px, gap 10px: `📷` `✈️` `💼` `▶️`. Each is 42×42, radius 12px, background `#ffffff0d`, border `var(--line)`. Hover background `--g`. These anchors have no `href`.

محصول: امکانات, قالب‌ها, صفحه‌ساز, تعرفه‌ها. منابع: وبلاگ, آکادمی جوروب, مستندات API, وضعیت سرویس. تماس: `۰۲۱-۰۰۰۰۰۰۰۰`, `info@joorweb.com`, `تهران، ایران`. Those anchors also have no `href`. Link padding `4px 0`. Hover color `#fff`. Headings are `#fff`, 16px, margin-bottom 12px. Logo in the footer is `#fff`.

خبرنامه: email input placeholder `ایمیل`, button `عضویت`, and after submit only the button becomes `✓`. No request is sent. The form uses `.phone.sm`, whose button padding is `8px 14px`.

Copyright bar: border-top `var(--line)`, margin-top 50px, padding-top 22px, centered, 14px: `© ۱۴۰۵ جوروب — تمامی حقوق محفوظ است.`

Light footer does not become the light page color. It is background `#12102a`, text `#a29fbd`, `border-top: 0`, and the newsletter field uses `#ffffff10` / `#ffffff22` with white input text.

## Interactions

Implemented in the page, with no network call:

- Theme toggle persists `jw-theme` and sets `data-theme` on `html`.
- Mobile menu sets `data-open="true"` on `NavigationMenu` below 1000px. A nav click closes it.
- Header adds class `sc` after `scrollY > 30`.
- Phone forms in Hero, CTA, and White label accept `09` plus 9 digits and then show `کد ارسال شد ✓`. Anything else shakes the field. Nothing is submitted.
- Hero mic toggles a local voice flag. It does not use the microphone. The console types `heroScenes` on a timer.
- Grow tabs switch three panels. The empty `i#j5tabi` has no CSS and does nothing.
- Pricing `Switch` (`label` `تغییر دوره`, `role="switch"`) switches the displayed period. The thumb is website CSS on `.jw-switch::before`, using `var(--g)`. Yearly price is the monthly number times 10. `bindTilt` runs again because the cards re-render. The hot plan’s `پیشنهاد ما` and the yearly note are `Badge`.
- FAQ opens one row by setting `maxHeight` to `scrollHeight`.
- White-label brand buttons and the custom name/color fields change the fake panel. Auto-advance is 3500ms until the visitor picks a brand or types. Reduced motion does not auto-advance.
- Migration drop zone accepts a drag for the displayed file name, or starts from the scroll trigger. The note in the component says no file is uploaded. The calculator only updates local numbers.
- Newsletter `Button` `type="submit"` changes its text to `✓` and sends nothing. Phone and CTA submit buttons are the same `Button`, painted with `--g` in `PhoneForm.css`. The phone field itself stays `type="tel"`.
- Glow follows the pointer when `(hover: none)` is false. Touch does not move it.
- In-page `#id` links scroll through Lenis when motion is running and the id exists. `ورود` calls `preventDefault`. Logo `href` is `#`.

Not implemented. Do not invent a destination or a handler:

- Login, account, and `/login` are not in this app.
- Footer column links and the four social marks have no `href`.
- Phone capture and the newsletter have no endpoint.
- Hero voice has no audio API.
- File drop has no upload.
- `#j5tabi` has no behavior.
- English copy and an LTR layout are not implemented.

## Shared UI consumption

This is the usage map. Props below are the ones the landing passes. Unlisted props keep the component default. These names are the current structure. They are not an approved API. Status stays Proposed or Open, as the catalog already records. No semantic token id is assigned here.

Imports from `@joorweb/shared-ui`, and nothing else from that package:

| Export | Consumer | Section |
| --- | --- | --- |
| `NavigationMenu` | `apps/website/src/components/Header/Header.tsx` | Header |
| `IconButton` | `Header.tsx`, `apps/website/src/components/Hero/Hero.tsx` | Header menu, hero microphone |
| `Button` | `apps/website/src/components/PhoneForm/PhoneForm.tsx`, `apps/website/src/components/Footer/Footer.tsx` | Hero, CTA, and white label through `PhoneForm`; newsletter in the footer |
| `Switch` | `apps/website/src/components/Pricing/Pricing.tsx` | Pricing period |
| `Badge` | `Pricing.tsx`, `apps/website/src/components/Standards/Standards.tsx` | Hot plan, yearly note, standards categories |

`TextInput`, `Tabs`, `SectionHeader`, `ProgressIndicator`, `Tooltip`, `Spinner`, `Icon`, `Label`, `Avatar`, `Checkbox`, `Radio`, `Select`, `Combobox`, `Textarea`, `Separator`, and `Skeleton` are not imported by `apps/website`. `Icon` and `Spinner` render only when `IconButton` renders them. The landing never sets `loading` on `IconButton`, so `Spinner` is not shown.

### How the variables connect

Shared stylesheets that still ship set `font: inherit` and read `--jw-*`. They do not assign a landing color. A missing variable does not become a color. Where one of those stylesheets writes a fallback, it is the fallback in that file. Button is headless and ships no stylesheet. The website paints its submit controls on `.phone .jw-button` in `apps/website/src/components/PhoneForm/PhoneForm.css`. The website does not add a fallback that the remaining shared stylesheets do not already have.

`--g` is the landing gradient in `apps/website/src/styles/global.css` `:root`. It is not a semantic token.

`PhoneForm.css` sets the button variables on the form, which is the ancestor:

```css
.phone {
  --jw-button-foreground: #fff;
  --jw-button-background: var(--g);
  --jw-button-primary-foreground: #fff;
  --jw-button-primary-background: var(--g);
  --jw-button-hover-background: var(--g);
  --jw-button-pressed-background: var(--g);
}
```

`.phone .jw-button` also sets `color: #fff` and `background: var(--g)`. That selector beats `.jw-button[data-weight="primary"]`. Hover sets `background: var(--g)` again on `.phone .jw-button:hover`. The landing does not set `--jw-button-border`, `--jw-button-focus-outline`, or the disabled and loading variables.

`Header.css` sets these variables on `.hact .jw-icon-button:has([data-icon="menu"])`. The same rule also sets `display`, `background: none`, `border: 0`, `color: #fff`, and `font-size: 26px`.

```css
.hact .jw-icon-button:has([data-icon="menu"]) {
  --jw-icon-button-foreground: #fff;
  --jw-icon-button-tertiary-foreground: #fff;
  --jw-icon-button-background: transparent;
  --jw-icon-button-tertiary-background: transparent;
}
```

That rule does not set `--jw-icon-button-hover-background`. Shared `IconButton.css` then uses `var(--jw-icon-button-hover-background, var(--jw-icon-button-background))`. Light theme changes the two foreground variables to `#17142e`.

`Hero.css` sets the microphone variables on `.x-input .jw-icon-button`: `--jw-icon-button-foreground` and `--jw-icon-button-tertiary-foreground` are `#fff`, `--jw-icon-button-background` and `--jw-icon-button-tertiary-background` are `#ffffff14`, and `--jw-icon-button-hover-background` is `#ffffff26`. The same rule also sets `background` and `color`. Voice mode, `.x-console.voice .x-input .jw-icon-button`, sets the two background variables and `background` to `var(--g)`. Light theme’s idle rule sets the foreground variables to `#17142e` and the background variables to `#fff`. The voice rule has four classes, so it still wins over that idle light rule for the background variables. The light voice rule sets only the two foreground variables to `#fff`.

`Header.css` sets `--jw-navigation-menu-gap: 26px` and `--jw-navigation-menu-foreground: #cfcbe8` on `nav`. Light theme sets the foreground variable to `#3d3a5c`. The dark cascade is in section 3. These are the only navigation-menu variables the landing sets. It does not set the background, border, hover, pressed, current, disabled, or focus-outline variables.

`Pricing.css` sets the switch variables on `.tog .jw-switch`:

```css
.tog .jw-switch {
  --jw-switch-foreground: transparent;
  --jw-switch-background: #ffffff10;
  --jw-switch-border: #ffffff26;
  --jw-switch-checked-background: #ffffff10;
}
```

Light theme sets background and checked-background to `#fff` and the border to `#1e1a4a1c`. Checked and unchecked tracks are the same value. The move is the `::before` thumb, from `right: 4px` to `right: 30px` when `[aria-checked="true"]`. The landing does not set the switch gap, hover, pressed, focus, disabled, or loading variables.

Badge variables the landing does set:

| Place | File | Variables |
| --- | --- | --- |
| Yearly note | `Pricing.css` `.tog .jw-badge` | `--jw-badge-foreground: #4ade80`, `--jw-badge-background: #22c55e22`. Light: `#15803d` and `#dcfce7`. |
| Hot plan | `Pricing.css` `.plan .jw-badge` | `--jw-badge-foreground: #fff`, `--jw-badge-background: var(--g)`. |
| Standards | `Standards.css` `.j5-badges .jw-badge` | Dark: `--jw-badge-background: #7c6cff14`, `--jw-badge-border: #c4b5fd55`. No foreground variable. Light: foreground `#4c1d95`, background `#ffffffcc`, border `#c4b5fd`. |

`.tog .jw-badge` and the light standards rule also set `color` to the same hex as the foreground variable. `.plan .jw-badge` does not set `color`; it sets the foreground variable.

### NavigationMenu

`Header.tsx` passes `label="اصلی"`, `open={open}`, and one item per `navLinks` entry. Each item is `{ href, label, onClick: () => setOpen(false) }`. `current` and `disabled` are not passed. The component puts `label` on `aria-label`, and `open` true sets `data-open="true"`. `onClick` does not call `preventDefault`, so the `href` still navigates. None of the items are the current page.

The menu `IconButton` toggles `open`. At `max-width: 1000px`, `Header.css` hides `nav` until `[data-open="true"]`, then shows it as a column, `background: #0d0b18f5`, padding 20px. Above that query the base rule is `nav { display: flex }`, so `data-open` does not hide the row. The links are keyboard links. The component does not add arrow-key behavior.

### IconButton

Both calls use `weight="tertiary"`, default `type="button"`, and no `intent`, `disabled`, `loading`, or `aria-describedby`.

| Place | `accessibleName` | `icon` | `children` | `onClick` |
| --- | --- | --- | --- | --- |
| Header | `منو` | `menu` | `☰` | toggles `open` |
| Hero input | `حالت صوتی` | `microphone` | `🎙` | `toggleVoice` |

`accessibleName` is `aria-label`. `Icon` stores `icon` on `data-icon` and sets `aria-hidden="true"`. The visible mark is `children`, not a library glyph. `lucide-react` is not imported. The header button is shown only inside `max-width: 1000px`, by `.hact .jw-icon-button:has([data-icon="menu"])`. The microphone is a 44×44 circle in `.x-input` and is not inside that `:has` rule. Voice mode adds the `::after` ring in `Hero.css`. Neither button has `title`. The theme button is not an `IconButton`.

### Button

`PhoneForm.tsx` renders `<Button weight="primary" type="submit">`. The label is `کد ارسال شد ✓` after a match, otherwise the `button` prop: `شروع رایگان` in Hero and CTA, `نماینده شو` in white label. CTA uses the default class `phone`. Hero adds `hr`. White label uses `phone u-wform`. No `onClick`, `intent`, `disabled`, `loading`, or `aria-describedby`. The form `onSubmit` calls `preventDefault`. `toAsciiDigits` then tests `^09\d{9}$`. A miss adds class `err` on the input. A hit sets local state. Nothing is posted.

`Footer.tsx` uses the same `weight="primary"` and `type="submit"` inside `<form className="phone sm">`. The label is `عضویت`, then `✓` after submit. The input placeholder is `ایمیل`. There is no pattern check and no request.

`PhoneForm.css` gives `.phone .jw-button` padding `12px 24px`, radius 14px, weight 700, and the neon shadow. `.phone.sm .jw-button` uses padding `8px 14px`. At `max-width: 600px`, `.phone .jw-button` padding is `11px 14px`. The form stays a row at every listed width. That is from the stylesheet.

### Switch

`Pricing.tsx`: `<Switch label="تغییر دوره" checked={yearly} onCheckedChange={setYearly} />`. `disabled` and `loading` are not passed. The component renders a `button` with `type="button"`, `role="switch"`, and `aria-checked`. The label text is the accessible name. `Pricing.css` makes that text transparent and draws the thumb. Changing it sets `yearly`. The shown price is `plan.price` or `plan.price * 10`, then `moneyThousands`. The unit is `تومان / ماه` or `تومان / سال`. The effect calls `bindTilt` again because the cards re-render. The control does not submit a form.

### Badge

`children` is the only prop. The component renders a `span` with class `jw-badge`. It is not a button and it does not take focus.

| Text | Where | Position from the stylesheet |
| --- | --- | --- |
| `۲ ماه رایگان` | inside the سالانه span in `.tog` | static, 12px |
| `پیشنهاد ما` | first child of `.plan.hot` | `.plan .jw-badge` is absolute `top: 18px; left: 18px` |
| `IFRS`, `FIFO`, `میانگین موزون` | `.j5-badges` in Standards | flex row, gap 12px, wrap |

`.plan .jw-badge` is scoped to `.plan`, so the yearly note and the standards badges are not absolutely positioned by that rule.

### What stayed in the website

- Glass `ورود` and neon `شروع رایگان` in the header, and `انتخاب پلن` on each plan, are `<a class="btn glass">` or `<a class="btn neon">`. `Button` is a `button` and has no `href`. `ورود` calls `preventDefault`. The plan links go to `#cta`. Hot plans use `neon`. The others use `glass`. Those classes are `global.css`, not shared CSS.
- The theme control is `<button class="j5-theme" title="تم روشن/تیره" aria-label="تغییر تم">`. `IconButton` has no `title` prop. `Tooltip` keeps its text in the document, so it would show `تم روشن/تیره` without hover. The landing does not use it.
- The phone field is `<input type="tel" inputMode="numeric" placeholder="شماره موبایل" maxLength={11}>` with no `<label>`. `TextInput` requires `label`, renders `Label`, and does not test `^09\d{9}$`. `type="tel"` on `TextInput` only selects a keypad. The newsletter input and the white-label name input (`type="text"`) and color input (`type="color"`) are not telephone fields.
- Grow tabs are `<button type="button">` inside `.j5-tabs`. The selected button gets class `on`. Inactive `.j5-g` panels stay in the document at opacity 0. `html.rm` shows every panel. `Tabs` sets `role="tab"`, hides the unselected panel with `hidden`, and does not render that panel’s content. The empty `i#j5tabi` has no CSS.
- Section titles are `span.tag` plus `h2.ttl`, often with `span.grad` and class `rv`. `SectionHeader` can compose `title` inside a heading at `level`, and it adds no page class. It does not supply `.tag`, `.grad`, `.ttl`, or the motion class. The landing does not import it.
- Percentage bars are widths: preloader `#pfill`, migration `#uprog`, and the standards `.j5-split i` elements. `ProgressIndicator` takes `label` only, renders `role="status"`, and has no percentage prop.
- FAQ rows are a website `button` plus a div whose `maxHeight` is set to `scrollHeight`. No shared component is a disclosure.
- Glow and thread are overlays. Glow follows the pointer when `(hover: none)` is false. Thread is an empty SVG whose path is computed in `motion.ts`. No shared component draws either.
- Pricing period math, `bindTilt`, and the plan anchors stay in `Pricing.tsx`. Only the switch and the two badges are shared.

### Widths from the stylesheet

These notes are read from the media queries. They are not a browser pass. `.wrap` is `max-width: 1240px` and `padding: 0 22px` at every width below. The header menu breakpoint is `max-width: 1000px` in `Header.css`. There is no shared breakpoint token.

At 1440px none of `max-width: 1250px`, `1200px`, `1100px`, `1000px`, or `600px` match. `min-width: 1001px` does. The nav is a row. The menu `IconButton` stays `display: none`. Glass and neon header links are shown. The hero grid is `1fr 1.1fr`. The demo is `1fr 200px`. Plans are 4 columns. `.sec` padding is `110px 0`.

At 1024px, `max-width: 1250px` and `max-width: 1100px` match. `max-width: 1000px` does not, and `min-width: 1001px` does. The header stays the desktop row, so the menu button stays hidden and both header links stay shown. The hero copy and the demo stay two columns. The demo itself becomes one column under `.u-demo`. Its action cards are a wrapping row (`flex: 1 1 170px`), not the absolute cards in the `max-width: 1200px` and `min-width: 1001px` rule, because `.u-demo .x-acts` wins. Plans are 2 columns. Flow, arms, standards, grow, migration, white label, and the footer still use the rules that change only at 1000px or 600px.

At 768px, `max-width: 1000px` matches and `max-width: 600px` does not. The nav is hidden until `data-open="true"`, then a column. The menu `IconButton` is `display: block`. Glass `ورود` is hidden. Neon `شروع رایگان` stays. `.hrow` is `space-between`. The hero grid is one column. Flow is one column, its step list is hidden, and its scenes are in normal flow. Arms are 2 columns. Standards, the grow panel, migration, and white label are one column. Plans are 2 columns. The footer is 2 columns. Grow tab buttons keep `10px 18px`. `.sec` padding stays `110px 0`.

At 375px, `max-width: 600px` matches. The neon header link is hidden too. `.sec` padding is `80px 0` and `.lead` is 16px. The phone button padding is `11px 14px`. Hero padding-top is 100px. The console min-height is 340px, padding 14px, radius 24px. `.x-acts { flex-direction: column }` loses to `.u-demo .x-acts`, so those cards stay a wrapping row with `flex: 1 1 170px`. Arms, plans, and the footer are 1 column. Grow panel padding is 20px and its tab buttons are 13px with padding `8px 10px`. The white-label aside is `display: none`. Standards panel padding is 20px. Migration savings stay 2 columns.

### Left open

Button, Icon Button, Text Input, Switch, Spinner, Tabs, Navigation Menu, Progress Indicator, Section Header, and Badge stay Proposed. Design readiness stays Needs Review. Separator, Avatar, Skeleton, and Tooltip stay Open. Exact prop names stay Open / Needs Review. The icon glyph source stays Open. Whether Selected names the current navigation item stays Open. Tab arrow keys stay unlisted, and the landing does not add them. No semantic mapping is created.

## Inventory

Types match the landing audit. A is a page section. B is a control whose job already exists in the 90-row catalog. C is website visual identity. D is a utility and is not a catalog row.

The usage map is Shared UI consumption. Consumed from `@joorweb/shared-ui`, with the landing look left in website CSS:

- `NavigationMenu` for the header links.
- `IconButton` for the header menu and the hero microphone. The graphic is the existing emoji, passed as `children`. `lucide-react` is not installed.
- `Switch` for the pricing period.
- `Badge` for `پیشنهاد ما`, the yearly note `۲ ماه رایگان`, and the standards categories `IFRS`, `FIFO`, and `میانگین موزون`. The plan badge’s absolute position stays on `.plan .jw-badge`. The other badges keep their own website paint.
- `Button` `type="submit"` for the phone, CTA, and newsletter actions. Neon paint stays in `PhoneForm.css`.

Left website-specific because the shared API or behavior does not match:

- Glass `ورود` and neon `شروع رایگان`, and the plan `انتخاب پلن` links. They are anchors. `Button` is a `button` and has no `href`.
- Theme button. It keeps `title="تم روشن/تیره"`. `IconButton` has no tooltip prop, and `Tooltip` is always in the document, so using it would show that text all the time.
- Phone, newsletter, and white-label text fields. `TextInput` can be `type="tel"` and can share an `id` with `Label`. It still renders its own label and does not validate. The phone field uses a placeholder as its only name, and the page checks `^09\d{9}$`. Newsletter and white-label fields are not telephone fields.
- Grow tabs. Reduced motion shows every panel at once. `Tabs` hides the unselected panel. The panels also keep their own opacity transition.
- Section titles (`.tag` + `.ttl`). `SectionHeader` can compose title content inside the heading. These titles also need a `.tag` kicker and often class `rv` for the motion module. The gradient, the motion class, and the page CSS stay here.
- Progress meters in the preloader, migration, and standards examples. They are percentage widths. `ProgressIndicator` is status text and has no percentage prop.
- FAQ disclosure, range inputs, the color input, footer links without `href`, and the social marks.
- Glow, thread, hero art, typography, palette, dark/light, GSAP, and Lenis.

| Element | Type | Where |
| --- | --- | --- |
| Preloader, Header, Hero, Reveal, Flow, Arms, Standards, Grow, Migration, White label, Pricing, FAQ, CTA, Footer | A | `apps/website/src/components/` |
| Header nav, menu button, hero mic, pricing switch, plan badge, yearly note, standards categories, submit buttons | B | `@joorweb/shared-ui`, painted by website CSS variables |
| Theme button, glass and neon links, phone field, Grow tabs, section titles, progress meters, FAQ, ranges | B | Website components. Not swapped. |
| Glow, Thread, logo mark, palette, IRANSans, hero console, reveal hub, flow scenes, arms cards, standards panel, grow panels, migration story, white-label mock, plan cards, FAQ accordion, CTA band, footer chrome | C | Website only |
| `theme.ts`, `motion.ts`, `reduced.ts`, `tilt.ts`, `migrate.ts`, `format.ts`, `landing-document.ts` | D | `apps/website/src/landing/` and `content/` |

## Boundaries

- Landing colors stay in website CSS. They are not semantic tokens and must not be copied into `packages/shared-ui`.
- Shared controls on this page read website custom properties. The neon gradient, glass fill, glow, and palette stay in website CSS. They are not copied into `packages/shared-ui`.
- GSAP, ScrollTrigger, and Lenis are not imported outside `motion.ts`.
- Theme code does not start or refresh animation. Motion code does not read or write `jw-theme`.
- No catalog row is added because the landing uses a control.
- Puck and Page Schema are not in this app. `landingSectionOrder` is only a comment that a later schema could replace the list.
- Admin and the root Vite app are separate packages.

## Known issues

- `/favicon.ico` 404s. There is no favicon in `apps/website`. Do not invent a mark.
- Vazirmatn is not referenced. Do not add the CDN or a font file.
- Weight 900 is not requested. Faces stop at 700. Do not add a 900 file. Weights 200 and 300 are installed and unused by these rules.
- Link destinations that are missing stay missing: `ورود` is prevented, footer and social anchors have no `href`, phone and newsletter do not submit.
- Direction is RTL only. Style uses physical `left` and `right`. There is no LTR sheet.
- `--p`, `--p2`, and `--m` are declared on `:root` and are not referenced. `--c` is referenced by `WhiteLabel.css`, and the preset buttons shadow it with their own `--c`.
- The thread path is measured from live section heights. It is not stored.
- Hero wave height uses `Math.random` and has no single rest height.
- `#j5tabi` has no style.
- The 1200px absolute action-card rule and the 600px column rule for `.x-acts` are present and, on this markup, lose the cascade described under Breakpoints.

## What this file does not do

It does not replace these colors with Enterprise Blue. It does not assign them to `color.action`, `color.surface`, or any other semantic name. The shared taxonomy stays as approved. Shared UI structure is not a finished visual system.
