# Murhaf Orfali — Portfolio

[English](README.md) · **Deutsch** · [العربية](README.ar.md)

![Portfolio-Vorschau](docs-screenshot.png)

Modernes, responsives persönliches Portfolio von **Murhaf Orfali**, Fachinformatiker für Anwendungsentwicklung (IHK) und Java- & JavaScript-Entwickler in Hamburg.

**Live-Demo:** https://murhaf2211.github.io/profile/ *(wird nach dem Merge über GitHub Pages aktiviert)*

## Highlights

- **Dreisprachig:** Englisch als Standard, Deutsch und Arabisch (RTL) per Sprachumschalter, gespeichert in `localStorage` (`?lang=de|ar` funktioniert ebenfalls)
- Hero mit professionellem Portrait, ehrlicher Kenntnisse-Sektion, Live-Projektkarten, Zertifikate-Galerie mit Lightbox zum Vergrößern, Werdegang-Zeitleiste
- Zertifikate nach Relevanz gruppiert: neue Fische Java, BBQ, DCI, JavaScript/HTML/CSS/MySQL, MCDST, CompTIA Network+ und A+ — komprimiert und lazy-loaded
- Barrierearm: Skip-Link, Fokus-Zustände, Lightbox per Tastatur schließbar, `prefers-reduced-motion`, mobile Navigation
- Kontaktformular mit Validierung, das eine E-Mail per `mailto:` erstellt — kein Backend, nichts wird gespeichert

## Technologien

HTML5 · CSS3 (Grid/Flexbox, Custom Properties) · Vanilla JavaScript (IntersectionObserver, i18n-Wörterbuch)

## Lokal starten

`index.html` im Browser öffnen oder den Ordner servieren:

```bash
python3 -m http.server 8000
# dann http://localhost:8000 besuchen
```
