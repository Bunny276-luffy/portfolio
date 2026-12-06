# Yashasvi Beesam — Portfolio (2026)

A minimal, executive-grade personal portfolio built with a matte obsidian (`#050507`) and frosted-glass aesthetic, pairing crisp editorial typography with smooth scroll- and click-driven page transitions.

## Features

- **5-Page View Architecture:** `Intro`, `Education`, `Experience`, `Projects & Stack`, and `Contact` synced to URL hashes (`#intro`–`#contact`) with browser Back/Forward support.
- **Scroll & Swipe Page Transitions:** Mouse wheel and mobile touch swipes transition between pages once reaching page edges, while allowing natural scrolling within taller sections (`Projects & Stack`).
- **Frosted Glass UI:** Translucent surfaces (`rgba(255, 255, 255, 0.03)` + `backdrop-filter: blur(20px)`) layered over an architectural CSS grid and ambient radial glow.
- **Accessible Motion:** Honors `prefers-reduced-motion: reduce` by disabling transition blurs and glides.

## Tech Stack

- **Bundler:** Vite
- **Styling:** Tailwind CSS, PostCSS
- **Typography:** Inter, Instrument Serif, Geist Mono
- **Motion:** GSAP

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Contact

- **Email:** [yashasvibesam@gmail.com](mailto:yashasvibesam@gmail.com)
- **GitHub:** [github.com/Bunny276-luffy](https://github.com/Bunny276-luffy)
- **LinkedIn:** [linkedin.com/in/yashasvi-beesam-1a067128a](https://www.linkedin.com/in/yashasvi-beesam-1a067128a/)
