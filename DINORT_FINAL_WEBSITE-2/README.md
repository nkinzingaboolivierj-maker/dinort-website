# DINORT Group website

Flat static site: HTML, CSS and a little JavaScript. No framework and no install step. One small Node script renders the work cards.

## Run it

```bash
# any static server works, for example:
python3 -m http.server 8000      # then open http://localhost:8000
```

Opening `index.html` straight from disk also works for browsing. The partner form needs Netlify to deliver messages, and video seeking works best through a real server.

## Folder map

| Path | What it is |
|---|---|
| `*.html` | 13 pages: home, about, work, studios (Film and Animation), interactive, ai-software, architecture, academy, research, partner, partner-thanks, privacy, 404 |
| `assets/brand/` | Logo files (navy, white, mark only) and the untouched original |
| `assets/media/showreel/` | Showreel 720p, 480p and poster |
| `assets/media/clips/` | 12 clips (MP4) with posters (WebP) |
| `assets/css/dinort.css`, `assets/js/dinort.js` | Shared styles and behaviour (player, filters, showreel chapters) |
| `content/work.json` | The list of work. This is the file you edit |
| `scripts/build.mjs` | Validates `work.json` and writes the work cards into the pages |
| `admin/` | Decap CMS login and editor (needs Netlify Identity, see below) |
| `asset-manifest.json` | Every file received, what it is and where it went |
| `docs/` | CMS setup and the showreel edit list |
| `FINAL_QA_REPORT.md`, `MEDIA_INTEGRATION_REPORT.md` | What was checked and what was placed |

## Add or change work

1. Put the video (MP4, 1280x720, no audio, under 25 MB) and a poster (WebP or JPG, 1280x720) in `assets/media/clips/`.
2. Add an entry to `content/work.json` (copy an existing one). Set `published` to `true`.
3. Run `node scripts/build.mjs` (Node 18 or newer). It checks the file paths and rewrites the cards on Work, Home, Film and Animation, Architecture and AI and Software.
4. Deploy.

`node scripts/build.mjs --check` only validates, and fails if any page is out of date.

Prepare a clip with ffmpeg:

```bash
ffmpeg -i input.mp4 -an -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=24" \
  -c:v libx264 -preset slow -crf 27 -movflags +faststart assets/media/clips/my-clip.mp4
ffmpeg -ss 2 -i input.mp4 -frames:v 1 -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" poster.png
convert poster.png -quality 78 assets/media/clips/my-clip.webp
```

## Deploy on Netlify

1. Connect the folder or repository. `netlify.toml` already sets the build command (`node scripts/build.mjs`) and publish directory (`.`).
2. The partner form is handled by Netlify Forms (`data-netlify` on `partner.html`). Submissions appear in the Netlify dashboard.
3. Change `https://dinortgroup.com` in the pages, `sitemap.xml` and `robots.txt` if the live address is different.

## Content manager (optional, needs setup)

`/admin` is a Decap CMS editor that changes `content/work.json` through Git, with draft, review and publish steps. Real login comes from Netlify Identity and Git Gateway. Steps are in `docs/PORTFOLIO_ADMIN_SETUP.md`. It has not been run against a live Netlify site, so test it once after setup.

## Brand

- White page background, navy `#041528` held in the `--navy` variable at the top of each page. It is a working value, not an owner confirmed one. The logo file itself measures `#01142F`.
- Type: Montserrat for headings, buttons and card titles (close to the DINORT wordmark lettering), Inter for reading text. Both come from Google Fonts with system fallbacks. Change them in one place: `--font-display` and `--font-body` at the top of `assets/css/dinort.css` and the font link in each page head.
- The logo is a raster file made from the supplied PNG. Ask for the vector original if you need print sizes.
- No horizontal rules, underlines or em dashes are used between text. Cards and buttons keep their box outlines.

## Required environment variables

None. No secrets are stored in this project. Netlify Identity and Git Gateway are switched on in the Netlify dashboard.

## Known limits

- Where the clips came from: they were made with AI video tools from DINORT prompts. That is recorded in `asset-manifest.json` and in the `rights` field of `content/work.json`, and it is not shown on the site. The site does not call them client projects, and the wording should stay that way unless an entry really is client work. A small line under a card can be set with `kind` in `content/work.json` (empty by default).
- Videos have no audio. The originals carried audio of unknown origin, so it was removed.
- The 3D watch model, the screen recording of a house model, and two stock-looking images were not used because their rights are not confirmed. See `asset-manifest.json`.
- Interactive and Academy pages have no media yet because none fit.
- The Three.js demo on the Film and Animation page loads from a CDN and needs internet access.
