# Murhaf Orfali — Portfolio

**English** · [Deutsch](README.de.md) · [العربية](README.ar.md)

![Portfolio preview](docs-screenshot.png)

A modern, responsive personal portfolio for **Murhaf Orfali**, Fachinformatiker für Anwendungsentwicklung (IHK) and Java & JavaScript developer in Hamburg.

**Live demo:** https://murhaf2211.github.io/profile/ *(to be enabled via GitHub Pages after merge)*

## Highlights

- **Trilingual:** English by default, with German and Arabic (RTL) via a language switcher, persisted in `localStorage` (`?lang=de|ar` also works)
- Hero with professional portrait, honest skills section, live project cards, certificates gallery with click-to-enlarge lightbox, experience/education timeline
- Certificates grouped by relevance: neue Fische Java, BBQ, DCI, JavaScript/HTML/CSS/MySQL, MCDST, CompTIA Network+ and A+ — compressed and lazy-loaded
- Accessible: skip link, focus states, keyboard-closeable lightbox, `prefers-reduced-motion` support, mobile navigation
- Contact form with validation that composes an email via `mailto:` — no backend, nothing stored
- Reveal-on-scroll animations and skill meters, pure CSS/JS, no frameworks

## Technologies

HTML5 · CSS3 (Grid/Flexbox, custom properties) · Vanilla JavaScript (IntersectionObserver, i18n dictionary)

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## About this rebuild

This replaces a 2018–2021 PHP portfolio. The old PHP contact form, `debug.log`, and large uncompressed certificate scans were removed; certificates are now curated, compressed cards. PHP, TypeScript and React are presented honestly at basic level.
