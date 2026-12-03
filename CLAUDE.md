# ProcessMind LLC — Claude Context
**Last updated:** December 2026
**Version:** 2.0.0

## What This Is
The professional consulting website for ProcessMind LLC — a process consulting and AI-enabled solutions firm owned by Phil Fenton. Light off-white/ink/gold aesthetic (v2, Dec 2026) with a PM circle badge mark. Tagline: "Every broken process has a solution. We find both." Built in React/Vite, deployed to GitHub Pages.

## Current Status
- **Live:** https://www.theprocessmind.com (HTTPS enforced)
- **Intro page:** https://www.theprocessmind.com/#/intro
- **Custom domain:** www.theprocessmind.com (CNAME in public/; apex redirects to www)
- **Deployed from:** gh-pages branch

## Tech Stack
| Layer | Choice | Notes |
|-------|--------|-------|
| Framework | React/Vite | Multi-page via HashRouter |
| Routing | react-router-dom (HashRouter) | Hash routing required for GitHub Pages static hosting |
| Hosting | GitHub Pages | gh-pages branch |
| Styling | CSS variables | Full light palette in :root block (one per page component) |
| Fonts | Inter, DM Mono | Google Fonts (no serif since v2) |

## Brand Palette (CSS Variables)
```css
--pm-bg:            #F7F6F3   /* MWS off-white */
--pm-surface:       #EFEEE9   /* elevated surfaces */
--pm-surface-hover: #E5E3DC   /* card hover */
--pm-dark:          #E8E6DF   /* alternate sections / footer */
--pm-text:          #111009   /* MWS ink */
--pm-text-mid:      #3A3830   /* secondary text */
--pm-muted:         #6B6760   /* labels, metadata */
--pm-gold:          #C4A962   /* MWS brand gold */
--pm-gold-dim:      #C4A96240 /* gold at low opacity */
--pm-border:        #DDDAD2   /* borders */
```
To retheme: update only the :root block. Do not change values elsewhere.
Exceptions (rgba can't use the vars): scrolled nav bg `rgba(247,246,243,0.96)`, App.jsx mobile menu `rgba(247,246,243,0.98)`. Keep these in sync with --pm-bg.

## Key Files
| File | Purpose |
|------|---------|
| src/App.jsx | Main site component. Full consulting site (hero, steps, use cases, about, contact). |
| src/Intro.jsx | Cold intro one-pager. Served at /#/intro. QR code / forwarded link target. |
| src/main.jsx | Entry point. Mounts HashRouter with routes for App and Intro. |
| vite.config.js | base: '/' (custom domain configured) |
| public/CNAME | Custom domain: www.theprocessmind.com |

## Routes
| Path | Component | Purpose |
|------|-----------|---------|
| `/#/` | src/App.jsx | Main consulting site |
| `/#/intro` | src/Intro.jsx | Cold intro one-pager for QR codes / forwarded links |

**Routing note:** HashRouter is required for GitHub Pages (no server-side routing). All routes use `#/` prefix. When a custom domain is configured, HashRouter stays — do not switch to BrowserRouter without also adding a 404.html redirect.

## Main Site Sections (src/App.jsx)
Source of v2: ~/Downloads/ProcessMind/ProcessMind_v2.jsx (that file still contains pricing rows and dark nav rgba values — strip/swap if re-copied).
1. Nav — PM badge, section links, "Book a call"; mobile menu
2. Hero — services-first headline, discovery call CTA, contact strip, concentric circles
3. Marquee — service names cycling continuously
4. Services — IT Consulting / Business Process Analysis / Workflow Automation cards
5. Animated stats — $200K+, 7 steps, 90%, 3x (count up on scroll)
6. Seven Steps framework — hover turns name gold
7. Engagements — 4 use-case cards, 2x2 grid
8. About — approach/deliverable/industries grid (no pricing) + CTA
9. CTA band — "Tell us what's broken. We'll handle the rest."
10. Contact — form (name/email/org/problem, controlled inputs) → button builds mailto:info@theprocessmind.com with fields in subject/body (encodeURIComponent; no validation)

## Intro Page Sections (src/Intro.jsx)
1. Hero — "Your processes are costing you more than you think." + pill tags
2. Two Modes — Process Mode / Idea Mode cards with taglines
3. Seven Steps — same framework, same StepRow component pattern
4. Case Study — generic telecom PM example, stat grid (338/203/1), pull quote
5. What to Expect — 4-step numbered list of what happens in a session
6. CTA — "Let's talk about what makes sense." → mailto:info@theprocessmind.com

"Full site" links use `href="#/"`.

## Architecture Decisions
- Contact uses mailto: info@theprocessmind.com on both pages
- PM circle badge mark in nav and footer (both pages)
- No analytics, no backend, no CMS
- Noise texture overlay via SVG data URI — no external image
- Animated stats use IntersectionObserver + setInterval
- HashRouter chosen over BrowserRouter: GitHub Pages serves static files only — direct URL access to `/intro` would 404 without server config; hash routing works natively
- Each page component is self-contained: CSS variables, fonts, and all styles live in a `<style>` block inside the component — do not move shared styles to index.css

## Invariants — Never Change These
- **vite.config.js base must stay '/'** — custom domain is configured; do not revert to '/processmind/'
- **public/CNAME must stay `www.theprocessmind.com`** — do not change to apex; use www for reliable GitHub Pages cert provisioning
- **CSS variables live only in :root block** — never hardcode colors
- **Contact routes to info@theprocessmind.com** on both pages
- **No pricing on the site** — it comes up in conversation
- **Both pages share the same palette and fonts** — retheme App.jsx and Intro.jsx together
- **Use HashRouter — do not switch to BrowserRouter without adding a 404.html redirect for GitHub Pages**
- **New pages go in src/ as standalone components and get a Route in main.jsx** — do not nest pages inside App.jsx

## Pending Work
1. Verify info@theprocessmind.com receives mail (both pages now route there)
4. Add real case studies to main site as engagements complete
5. Add testimonials section when client feedback is available

## Entity Note
ProcessMind LLC is a single-member LLC owned solely by Phil Fenton. Any partner involvement is project-based and contract-specific — not a standing partnership. This site represents Phil's consulting business, not a shared entity.

## Claude Code Session Starter
"I'm working on the ProcessMind LLC consulting site at github.com/MysterWolf/processmind. Pull the repo and read CLAUDE.md. Site is live at www.theprocessmind.com (HTTPS enforced). vite.config.js base is '/'. CSS variables only in :root blocks inside each component. Contact routes to info@theprocessmind.com. Confirm before making any changes."

## Changelog
### December 2026
- v2 redesign: light off-white/ink/gold palette, Inter + DM Mono, PM badge — homepage replaced from ProcessMind_v2.jsx; pricing rows stripped before deploy
- Intro page restyled to match v2 (palette, fonts, badge, footer)
- Contact email switched to info@theprocessmind.com on both pages
- Fixed intro "Full site" links (were /processmind/, now #/)
- Contact form inputs wired into the mailto subject/body

### June 2026
- Removed all explicit pricing from site (discovery fees, build costs, retainer amounts) — pricing is never on the site, it comes up in conversation
- About section info grid now shows Approach, Deliverable, Industries only, with soft CTA below
- Intro page CTA changed from "The first session is free" to "Let's talk about what makes sense"
- Added react-router-dom (HashRouter) — site is now multi-page
- Added src/Intro.jsx — cold intro one-pager at /#/intro for QR codes and forwarded links
- Updated src/main.jsx to mount HashRouter with routes for App and Intro
- Deployed to GitHub Pages

### May 2026
- Initial site built: dark navy/gold theme, seven steps, animated stats, marquee, use cases
- Deployed to GitHub Pages
- Contact: mailto info@mysterwolf.studio (placeholder until domain acquired)

## Available Skills
Skills live at github.com/MysterWolf/skills. Pull that repo and read README.md
to see all available skills before starting work.

Relevant skills for this repo:
- spinup-site — reference for site architecture patterns
- update-context — update this CLAUDE.md after session, commit and push
- audit-repo — read-only snapshot of repo state

## Updated Claude Code Session Starter
"I'm working on the ProcessMind LLC consulting site at github.com/MysterWolf/processmind.
First pull github.com/MysterWolf/skills and read README.md so you know what skills are available.
Then pull this repo and read CLAUDE.md in full.
Site is live at www.theprocessmind.com (HTTPS enforced). vite.config.js base is '/'.
Routing uses HashRouter — main site is /#/, intro page is /#/intro.
CSS variables only in :root blocks inside each component. Do not move styles to index.css.
Contact routes to info@theprocessmind.com.
New pages go in src/ as standalone components with a Route added in main.jsx.
Confirm before making any changes."
