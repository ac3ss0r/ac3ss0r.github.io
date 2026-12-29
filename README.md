# acessor.github.io

Personal bio / portfolio page — pure HTML/CSS/JS, no dependencies. Served as-is
from the repo root on GitHub Pages.

## Structure

- `index.html` — main page: boot screen, hero, panels (about / contacts / projects)
- `ai.html` — AI usage disclosure page
- `css/style.css` — CRT theme (amber phosphor), CSS bezel (dark glossy plastic),
  scanlines, sweep, flicker, glitch title
- `js/main.js` — boot sequence, RU/EN i18n, GitHub repos fetch (with localStorage cache)
- `js/ai.js` — i18n and boot sequence for the AI disclosure page
- `assets/` — avatar, sound, BSOD font, HTML-Guard
- `favicon.ico`

## Notes

- CRT effects are CSS-only (gradients + transform/opacity animations), so they stay
  cheap for the compositor. `prefers-reduced-motion` disables sweep/flicker/glitch.
- The boot sequence is skipped for returning visitors (sessionStorage), on
  `?noboot`, and under reduced motion. Click/any key skips it.
- Projects load from the public GitHub API; on failure (e.g. rate limit) a terminal
  style error is shown instead.
