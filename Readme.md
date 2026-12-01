```
    ██╗  ██╗ █████╗ ██████╗ ███████╗██╗  ██╗██╗████████╗
    ██║  ██║██╔══██╗██╔══██╗██╔════╝██║  ██║██║╚══██╔══╝
    ███████║███████║██████╔╝███████╗███████║██║   ██║   
    ██╔══██║██╔══██║██╔══██╗╚════██║██╔══██║██║   ██║   
    ██║  ██║██║  ██║██║  ██║███████║██║  ██║██║   ██║   
    ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝   ╚═╝   
```

<div align="center">

### _Where pixels meet philosophy._

A digital portfolio that doesn't just list work — it **tells a story**.<br/>
Scroll up past the top to find **Heaven**. Scroll down past the bottom to enter **Hell**.<br/>
Everything in between is pure DOM, CSS, and Vanilla JavaScript.

<br/>

[![Live Site](https://img.shields.io/badge/%E2%86%92_VISIT_PORTFOLIO-%230047AB?style=for-the-badge&logoColor=white)](https://itsharshitgoat.github.io/Website/)
&nbsp;&nbsp;
[![Source Code](https://img.shields.io/badge/SOURCE_CODE-%23181717?style=for-the-badge&logo=github)](https://github.com/itsharshitgoat/Website)
&nbsp;&nbsp;
[![MIT License](https://img.shields.io/badge/MIT_LICENSE-%23f5c211?style=for-the-badge)](LICENSE)

<br/>

**Zero** runtime frameworks &nbsp;·&nbsp; **Precompiled** Tailwind CSS &nbsp;·&nbsp; **PWA** offline-ready &nbsp;·&nbsp; **24** interactive projects

</div>

---

## I. Overview

> _"What if a portfolio wasn't a static resume on a screen — but a **place** you could explore?"_

This portfolio is built as a single-page experience in [`index.html`](index.html) with companion pages ([`thanks.html`](thanks.html), [`404.html`](404.html), [`Cs.html`](Cs.html)) and zero runtime frameworks or client-side bundlers. No React, no Vue, no GSAP—just semantic HTML5, precompiled Tailwind CSS ([`styles.css`](styles.css)), native browser APIs (`IntersectionObserver`, Web Audio API, `MutationObserver`, Service Workers), and ES6+ Vanilla JavaScript.

---

## II. Architecture & Integrations

```
┌────────────────────────────────────────────────────────────────────┐
│                         BROWSER RUNTIME                            │
│                                                                    │
│  ┌──────────────────┐   ┌───────────────────┐   ┌───────────────┐  │
│  │  HTML5 + ARIA    │   │  Precompiled      │   │  Vanilla JS   │  │
│  │  Semantic Layout │──▶│  Tailwind CSS     │──▶│  (ES6+)       │  │
│  │  + JSON-LD / SEO │   │  (styles.css)     │   │  Zero Deps    │  │
│  └──────────────────┘   └───────────────────┘   └───────┬───────┘  │
│                                                         │          │
│  ┌──────────────────┐   ┌───────────────────┐           │          │
│  │  Service Worker  │   │  Intersection     │◀──────────┘          │
│  │  (sw.js) + PWA   │   │  Observer Reveals │                      │
│  └──────────────────┘   └───────────────────┘                      │
└─────────────────────────────────┬──────────────────────────────────┘
                                  │
                 ┌────────────────▼────────────────┐
                 │        EXTERNAL SERVICES        │
                 │                                 │
                 │  Last.fm API   (Now Playing)    │
                 │  GitHub Charts (Contrib/Streak) │
                 │  FormSubmit    (AJAX Contact)   │
                 │  html2canvas   (VIP PNG Export) │
                 │  Google Analytics (gtag.js)     │
                 └─────────────────────────────────┘
```

### Key Technical Decisions
- **Precompiled Styles ([`styles.css`](styles.css)):** Ships only the Tailwind v3.4.17 utilities actually used by the pages—no heavy runtime CDN script.
- **Dependency-Free Reveals:** Uses `IntersectionObserver` with `prefers-reduced-motion` support (`reveal-pending` / `reveal-play`) instead of GSAP.
- **PWA & Offline Support ([`sw.js`](sw.js), [`manifest.webmanifest`](manifest.webmanifest)):** Uses a network-first strategy for HTML navigations (falling back offline to cached pages or `index.html`) and non-blocking stale-while-revalidate for local static assets.
- **On-Demand Heavy Libraries:** `html2canvas` on [`thanks.html`](thanks.html) is dynamically loaded only when the user clicks to download their VIP card.
- **Agent & Search Discoverability:** Includes [`llms.txt`](llms.txt), [`sitemap.xml`](sitemap.xml), [`robots.txt`](robots.txt), Open Graph / Twitter Cards, and JSON-LD `Person` structured data.

---

## III. The Hidden Realms

Above and below the portfolio live two full-viewport interactive dimensions triggered by overscrolling via mouse wheel, touch swipe, or keyboard navigation (`ArrowUp`/`PageUp`/`Home` at the top, `ArrowDown`/`PageDown`/`End`/`Space` at the bottom):

### Heaven — _The Quiet Layer_ (`#quiet-layer`)
Scroll up past the top of the page and `<main>` dissolves upward into a bright frosted-glass library shrouded in drifting CSS fog:
- **Synthesized Soundscape:** Uses the Web Audio API (`initAudio`) to fade in a soft low-A sine drone and low-pass filtered ambient wind noise.
- **3D Floating Books:** Perspective-rendered covers with modeled page edges, spine shadows, and hover dust particles featuring *The Art Of Game Design*, *Snow Crash*, and *Ready Player One*.
- **Mobile Stack:** Uses `MobileCardStack` so mobile visitors can swipe through the fanned book cards without leaving the realm.

### Hell — _The Infernal Realm_ (`#hell-layer`)
Scroll down past the footer (or double-swipe up on touch) to enter a dark volcanic dimension:
- **Atmospheric Effects:** Pulsing bottom lava glow, rotating smoke (`mix-blend-mode: screen`), rising ember particles with custom drift/duration variables, and flickering fire typography.
- **Sins of Bad Code:** Three terminal-styled cards (*Works On My Machine*, *The Untouchable Function*, and *Friday Deployment*).

Both realms pin the underlying scroll position, suppress transitions when modals are open, and adapt card stacks into swipeable decks below `768px`.

---

## IV. Interactive Features & Sections

| Section | What's Inside |
|---|---|
| **Navigation & Music Pill** | Fixed frosted-glass top pill with a magnetic hover/scroll-tracking blob (`#nav-blob`) plus a live Last.fm Now Playing pill (`#now-playing-pill`) that polls every 15s (and on tab focus), shows an animated 4-bar equalizer when playing or a history badge when idle, links directly to Spotify search, and hides once you scroll past the hero. |
| **Hero (`#home`)** | Gradient display title, looping typewriter tagline, GitHub / Resume / GitLab links, and a liquid-glass "Last updated" badge. |
| **About (`#about`)** | Two-column editorial layout featuring a sticky washi-taped Arc Card board (`arc-card.png`) alongside justified bio copy with automatically centered final lines. |
| **Hobbies (`#hobbies`)** | Three image cards (*Binge Watcher*, *Music Listening*, *Reading*) with smooth hover expand descriptions. |
| **Languages & Tools (`#skills`)** | Glassmorphic `.skill-pill` badges for **8 languages** (`C`, `Rust`, `Java`, `Python`, `HTML`, `CSS`, `JavaScript`, `SQL`) and **7 tools** (`Zen`, `Zed`, `ChatGPT`, `Kaset`, `Notion`, `OpenCode`, `Warp`), paired with a full-width GitHub contribution graph and streak stats card. |
| **Certifications (`#certifications`)** | 8-tile Bento grid opening into an enhanced lightbox modal (`#cert-modal`) showcasing **AI with Machine Learning** (DTU), **Go** (HackerRank), **Azure Fundamentals (Az-900)** (Microsoft), and **Java / Python / JavaScript / CSS / HTML** (Codédex). |
| **Projects (`#projects`)** | **24** 3D flip cards (`rotateY(180deg)`) where the front links to the live demo/repo and the back reveals *"So, why I made it?"*. Loads 6 Featured cards initially, with progressive **Load More** (`+6` on desktop, `+3` on mobile). |
| **Blog & Research (`#blog`)** | Infinite-looping card carousel (`#blog-track`) with 4 posts (*it's been a while*, *Think AI is Cool*, *How Human think*, *What I Am Doing*), flip-card summaries, `localStorage`-backed emoji reactions (`heart`, `rocket`, `smile`), and full reader modals (`#modal1`–`#modal4`). |
| **Contact (`#contact`)** | Split-panel layout with sky photography (`1.jpeg`), custom red-glow validation, FormSubmit `/ajax/` submission, social links pill, and redirect to the VIP Club page. |

### Featured Projects (First 6 of 24)

| Project | Summary | Link |
|---|---|---|
| **General Store** | Local vector database & MCP server indexing study materials for unlimited local AI querying. | [Visit](https://itsharshitgoat.github.io/Vibecode101/) |
| **Redbrain** | Context- and tone-aware AI moderation safety net for Reddit communities. | [Reddit App](https://developers.reddit.com/apps/skyforredbrain) |
| **Wrap** | Discord bot logging server events year-round to generate AI "Wrapped" annual recaps. | [GitHub](https://github.com/Itsharshitgoat/Wrap-Discord-Bot) |
| **Quickset** | Zero-friction, single-click focus timer engineered to eliminate setup overhead. | [Visit](https://itsharshitgoat.github.io/Softstack/quickset.html) |
| **Novaweb** | Answer-synthesizing search engine aggregator designed to cut lookup time. | [Demo Video](https://youtu.be/BtsuqDRf9rk) |
| **Portfolio** | This site—designed as an interactive digital handshake. | [Live Site](https://itsharshitgoat.github.io/Website/) |

<details>
<summary>All 18 Additional Projects in the Grid</summary>

- **SCA** — Department code hub for School of Computer Application ([GitHub](https://github.com/Itsharshitgoat/School-Of-Computer-Application))
- **Touch Grass** — Satirical reminder to step away from screens ([Visit](https://itsharshitgoat.github.io/touchgrass/))
- **LLM - 101** — Personal knowledge base on how LLMs work under the hood ([GitHub](https://github.com/Itsharshitgoat/LLM-101))
- **Tasks Master** — Speed-coded minimalist daily task manager ([GitHub](https://github.com/Itsharshitgoat/taskMaster))
- **Carbon Path** — Personal carbon footprint tracker ([GitHub](https://github.com/Itsharshitgoat/School-Of-Computer-Application/tree/main/JMP))
- **Board** — Infinite visual workspace canvas for mapping ideas ([Visit](https://itsharshitgoat.github.io/Board/))
- **PKM** — Competitive Pokémon team builder and type-synergy visualizer ([Visit](https://poke-match-five.vercel.app/))
- **View** — Distraction-free Unsplash wallpaper gallery ([Visit](https://itsharshitgoat.github.io/View/))
- **Quest** — Automation script for Discord quests ([GitHub](https://github.com/Itsharshitgoat/Discord-Quest))
- **Asana** — Calm focus timer with themes and quotes ([Visit](https://itsharshitgoat.github.io/Asana))
- **R P S** — Modern Rock Paper Scissors game ([GitHub](https://github.com/Itsharshitgoat/RPS-Game))
- **Junction** — Cozy tea shop storefront concept (*The Chai Junction*) ([Visit](https://itsharshitgoat.github.io/TCJ/))
- **To Mind** — Ultra-minimalist thought & note capture app ([Visit](https://itsharshitgoat.github.io/Softstack/To%20Mind.html))
- **Macncheese** — Warm, conversational AI chatbot concept ([Visit](https://itsharshitgoat.github.io/Softstack/Macncheese.html))
- **WebOS** — Browser-based retro 90s OS portfolio ([Visit](https://itsharshitgoat.github.io/HarshitWebOS/))
- **T AI** — Local-first autonomous LLM agent exploration ([GitHub](https://github.com/Itsharshitgoat/T))
- **Question** — Interactive coded invite site ([Visit](https://itsharshitgoat.github.io/Invite/))
- **Retrot** — Gamified 8-bit adventure resume ([Visit](https://itsharshitgoat.github.io/Retro-Portfolio/))

</details>

---

## V. Companion Pages

- **[`thanks.html`](thanks.html) — VIP Club:** Post-contact confirmation card generating a random `VIP-XXXXXX` Member ID, a share modal (X, Instagram Stories instructions, Reddit), and PNG export (`vip.png`) powered by lazy-loaded `html2canvas`.
- **[`404.html`](404.html) — Missing Realm:** Frosted-glass 404 page clipped with the main site background texture.
- **[`Cs.html`](Cs.html) — Coming Soon:** Teaser page for **T AI Agent**.

---

## VI. Repository Structure

```
Website/
├── index.html               # Main portfolio page (markup, realm styles & vanilla JS)
├── styles.css               # Precompiled Tailwind CSS (v3.4.17) + custom base rules
├── sw.js                    # Service Worker (network-first pages, SWR local assets)
├── manifest.webmanifest     # PWA manifest
├── thanks.html              # VIP Club thank-you page (post-contact)
├── 404.html                 # Custom 404 page
├── Cs.html                  # Coming Soon page (T AI Agent)
├── llms.txt                 # AI-agent-friendly site & bio summary
├── robots.txt               # Crawler directives
├── sitemap.xml              # XML sitemap
├── Readme.md                # Project documentation
├── LICENSE                  # MIT License
├── 1.jpeg                   # Contact section background photo
├── arc-card.png             # Arc Card portrait featured in About Me
├── background.webp          # Site-wide fixed background texture
├── og.png                   # Open Graph / Twitter Card preview image
├── snowcrash.jpg            # Snow Crash book cover (Heaven layer)
├── icons/
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   └── icon-512.png
└── Certificate/
    ├── Az-900.png
    ├── CSS.png
    ├── HTML.png
    ├── Harshit Prasad.png
    ├── JAVA.png
    ├── JS.png
    ├── Python.png
    └── go.jpeg
```

---

## VII. Running Locally & Deployment

### Local Preview
Because Service Workers and FormSubmit's AJAX endpoint require HTTP(S) rather than `file://`, serve the directory over a local static server:

```bash
git clone https://github.com/itsharshitgoat/Website.git
cd Website

# Using Node
npx serve .

# Or using Python
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

### Deployment
Hosted directly on **GitHub Pages** from the `main` branch—no build step or CI workflow required.

---

## VIII. License & Connect

Licensed under the [MIT License](LICENSE) © 2025 Harshit.

<div align="center">

**[@itsharshitgoat](https://github.com/Itsharshitgoat)** · [GitLab](https://gitlab.com/itsharshitgoat) · [X / Twitter](https://x.com/itsharshitgoat) · [Instagram](https://www.instagram.com/itsharshitgoat/) · [Bluesky](https://bsky.app/profile/itsharshitgoat.bsky.social) · [LinkedIn](https://www.linkedin.com/in/harshit-prasad-833986370/) · [Reddit](https://www.reddit.com/user/itsharshitgoat)

</div>
