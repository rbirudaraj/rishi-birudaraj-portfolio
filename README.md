# Rishi Birudaraj — Portfolio

Personal portfolio for Rishi Birudaraj: operations experience, projects, creator studio, credentials, and résumé.

**Live site:** https://rishi-birudaraj-portfolio-uak8ye.freebuff.site

## Pages

- `/` — main portfolio (`public/index.html`)
- `/resume` — printable résumé (`public/resume.html`)

## Structure

- `public/` — static site: HTML, CSS, JavaScript, images, reel posters
- `worker/index.js` — small Cloudflare Worker that serves the static files
- `site-manifest.json` — deploy manifest for Freebuff Sites
- `server.mjs` — local preview server on `127.0.0.1:4173`

## Deploy on Netlify

- Connect this GitHub repo to Netlify.
- `netlify.toml` sets the publish directory to `public`. No build command is needed.
- Deploy the `main` branch.

## Run locally

```bash
bun server.mjs
```

Then open http://127.0.0.1:4173/.

## Notes

- Built with plain HTML, CSS, and JavaScript. No build step.
- Reel cards link to the original Instagram reels.
- Brand campaigns without a public reel appear as non-clickable cards.
