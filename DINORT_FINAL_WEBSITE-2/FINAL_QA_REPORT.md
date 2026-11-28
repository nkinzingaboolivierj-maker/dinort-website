# Final QA report

Date: 2026-10-30. Everything below was done in this session. "Verified" means a command or a headless browser run produced the result. "Code inspection" means read, not run.

## 1. What was received

- `DINORT_FINAL_WEBSITE.zip` (built from the Package Builder page): 13 static HTML pages, docs, manifest, sitemap, robots. No framework, no `package.json`.
- A first ZIP that held an unrelated point of sale project (`xr-system`, `xr-mobile-app`). The owner confirmed it was sent by mistake. It was not used.
- 13 distinct videos, 5 website design reference images, 2 other images, 1 GLB model, 2 logo files. 31 files in all, 6 of them exact duplicates. Every one is listed in `asset-manifest.json`.
- The earlier audit said no media had been supplied and the showreel was NOT_RENDERED. Both statements are now out of date and those documents were replaced.

## 2. Defects found in the received site, and what was done

| # | Finding | Action | Result |
|---|---|---|---|
| 1 | Nav and footer used a typed wordmark; favicon was a placeholder letter on a tile; no social image | Logo, favicons, touch icon, manifest and 1200x630 social card made from the supplied lockup | Fixed, verified by file checks and screenshots |
| 2 | Showreel band was an empty placeholder; Work page was empty | Showreel rendered and wired; 12 clips placed on Work, Home, Film and Animation, Architecture, AI and Software | Fixed, see section 3 |
| 3 | About 100 em dashes in titles, meta text and page copy | Rewritten with commas, colons, periods, brackets or a pipe in titles | 0 left in visible text on all 13 pages (checked in the browser) |
| 4 | Hairline rules and underlines between text: nav border, nav link underline, mobile menu separators, footer rule, process step rules, showreel note rule, hairline grids | Replaced with spacing, soft shadows and filled cards | Computed style scan of all 13 pages at desktop width found none (boxes around buttons, the search key and the 3D frame were kept on purpose). The mobile menu rule was changed in CSS and checked by code inspection and a screenshot only |
| 5 | Command palette script had `f=ed=pages.slice();var f=pages.slice();` which leaks a global | Reduced to one clean assignment on every page | Palette opens, lists 10 pages, filters ("arch" gives 2 results), no JS errors |
| 6 | Tertiary grey text measured 3.85:1 on white | Darkened to `#5F6B78` | 5.44:1 on white, 5.07:1 on the soft grey |
| 7 | Partner form: after a failed check, focus stayed on the button | First invalid field now gets focus and `aria-invalid` | Verified in browser |
| 8 | A scroll zoom effect on the showreel box would have clipped video controls | Removed | n/a |
| 9 | Showreel box was 21:9, which would crop 16:9 video | Changed to 16:9 | Verified in screenshot |
| 10 | Dead CSS from the old wordmark and an old data-URI favicon | Removed | grep shows none left (one data URI remains: the select arrow on the partner form) |
| 11 | README told users to rename `sitemap.txt` and run `build-zip.sh` | New README; script removed | Done |
| 12 | `robots.txt` did not exclude the new `/admin/` | Added `Disallow: /admin/` | Done |

## 3. Checks run

Test browser: headless Chrome 141 driven by Playwright, pages served from a local server with HTTP Range support. External hosts were blocked, so web fonts and the Three.js CDN did not load.

| Check | Method | Result |
|---|---|---|
| All 13 pages load at 1440 px and 390 px | Playwright | PASS: no JS errors, no 4xx, one h1 each |
| Horizontal overflow | Playwright (scrollWidth) | PASS: 0 px on all 26 page views |
| Local references (href, src, poster, data-video, data-small, og image files) | Script | PASS: 0 missing, 0 duplicate ids |
| Images have alt text and load | Script and browser | PASS: 0 missing alt, 0 broken |
| Work cards, filters (All, AI and Software), 12 and 3 entries | Playwright | PASS |
| Player dialog opens from a card (mouse and Enter key), plays, closes with Esc, focus returns to the card, source cleared | Playwright, VP9 stand-in files (see section 4) | PASS |
| Showreel chapter buttons seek and the current chapter is marked | Playwright, VP9 stand-in | PASS (22.2 s gives "Animation & 3D", 39.2 s gives "AI & Software") |
| Showreel does not autoplay, has controls, preload none | Playwright | PASS |
| Small screen and save-data pick the 480p file and it plays | Playwright, VP9 stand-in | PASS |
| Reduced motion: content visible, no errors | Playwright with reducedMotion | PASS |
| Mobile menu opens | Playwright | PASS |
| Partner form: empty submit shows 3 errors and focuses Name; a failed send shows the error message and keeps the form (no false success) | Playwright | PASS |
| `node scripts/build.mjs` and `--check` | Node 18+ | PASS: 12 entries, pages up to date, idempotent |
| `content/work.json`, `admin/config.yml` parse | Python | PASS |
| Colour contrast of main pairs | Calculation | navy on white 18.4:1, secondary text 7.3:1, white on navy 18.4:1, muted text on navy 7.2:1 |
| Video file facts | ffprobe | Showreel 61.58 s, H.264 High, 1280x720, yuv420p, no audio, 7.87 MB, faststart. 480p copy 2.65 MB. 12 clips total 5.8 MB |

## 4. Not verified, and why

- **H.264 playback.** The only Chrome available here has no H.264 decoder. The MP4 files were checked with ffprobe only. The player logic was tested with VP9 copies of the same files under the same file names (copies are not shipped). H.264 High is playable in Chrome, Edge, Safari, Firefox and mobile browsers, but nobody has watched these exact files in a normal browser yet. Please play the reel once.
- **Real devices, Safari, Firefox, screen readers.** Not available. Keyboard behaviour was tested only in Chrome.
- **Netlify.** Deploy, Forms delivery, Identity login and the Decap editor were not run. The partner form's success path is code inspection only.
- **Three.js demo** on the Film and Animation page: not rendered here (CDN blocked). Unchanged from the received site.
- **Performance scores** (Lighthouse): not run. Practices applied: posters with width and height, lazy images, `preload="none"` on the showreel, a light 480p copy, 1280 px clips.
- **Navy `#041528`** is not owner confirmed. The logo file samples to `#01142F`.
- **Logo** is a raster file made by removing the background of the supplied lockup. It was checked on white and on navy; edges are clean at screen sizes. A vector master would be better for print.
- **Contact numbers** inside the end card video were taken as given and not checked.

## 5. Second round: labels and fonts

Requested after the first delivery.

- The words "AI-generated" and "concept film" were removed from every visible place: card labels, the player, the showreel note, the Work, Home, Film and Animation, Architecture and AI and Software introductions, page meta descriptions. A text scan of all 13 pages finds none. The entry "Architecture concept model" is now "Architecture model". The provenance record stays in `asset-manifest.json` and in each entry's `rights` field.
- Fonts: Fraunces (serif) replaced by Montserrat for headings, buttons and card titles, Inter kept for text, with tuned sizes, spacing and balanced line breaks. Re-tested after the change: 13 pages at 390 and 1440 px plus 320, 768, 1024 and 1920 px show no horizontal overflow, no JS errors, no dashes; the player, filters and chapters still pass.
- Not verified: how Montserrat and Inter actually look. They load from Google Fonts and the test browser had no internet, so the tests ran on the fallback system font, which is similar in width. Please look at the live pages once.

## 6. Decisions you may want to reverse

- The site makes no statement that the clips are AI-made, and does not call them client work. Add a line per entry with `kind` in `content/work.json` if you want one.
- The emblem-only PNG was left out because you chose the DINORT Group lockup. The mark is still present inside the lockup.
- Not published for rights reasons: the 3D watch model, the house model screen recording, and the two stock-looking images. See `MEDIA_INTEGRATION_REPORT.md`.
