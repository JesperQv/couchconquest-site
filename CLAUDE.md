# Couch Conquest website

The website for the game, at couchconquest.com, hosted on GitHub Pages. Plain HTML, CSS and a little JavaScript: no build step, no frameworks. What is in this folder is what gets published.

- `index.html` holds every text on the page. `style.css` the look, `script.js` opens the screenshots large. `sparks.js` draws the moving sparks over the glow picture.
- Preview: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Rules

- **This repo is public.** Never copy raw game assets here (models, textures, sound effects, music files, icons). Finished screenshots, rendered video and the logo are fine. Never put passwords or private links here.
- Don't add 3D models, turnarounds or large pictures of the characters until Jesper says so. Anything committed stays in the public history.
- Only two fonts: Cinzel for headings, Nunito Sans for everything else.
- No AI-made images. Pictures come from the game itself or from the artists.
- Black background with a copper and teal glow and sparks (`img/glow.webp`), the same look as the itch page. Keep the page short: logo, a line or two of text, screenshots without titles. No video.
- Plain words, no abbreviations: Versus, not PvP.
- Page text is a draft until Jesper has rewritten it. Don't change words he has written unless he asks.
- Pictures are `.webp`, 1920 wide, with a `-960` copy for small screens.
- When `style.css`, `script.js` or `sparks.js` changes, change its `?v=` in `index.html` too, or browsers keep using their saved copy.
- Check changes at phone width (390px) as well as desktop.
