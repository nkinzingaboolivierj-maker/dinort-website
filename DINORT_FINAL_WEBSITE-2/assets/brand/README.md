# DINORT Group — logo kit

Source of truth: `source/Minimalist_Dinort_Group_Logo.original.png` (supplied, unmodified, 1672x941, opaque).
That file has a faint grey pattern baked into its background (RGB 230-255), so it cannot sit on a white page as-is.

## What was made
Every file below is derived from that one supplied image. Nothing was redrawn.
The logo is a single solid navy, so the background was removed by luminance-to-alpha
(solid ink = opaque, background pattern = transparent, edge anti-aliasing kept).
Ink colour sampled from the source: **#01142F** (the working site token is #041528; difference is negligible).

| File | Use |
|---|---|
| dinort-group-logo.png | Main logo (mark + DINORT / GROUP), transparent, navy — for white pages |
| dinort-group-logo-white.png | Same shape in white, transparent — only for navy / cinematic sections |
| dinort-mark.png | D mark only, transparent, 512x512 |
| favicon.ico, favicon-16/32/48.png | Browser icons (white tile so they stay visible in dark tabs) |
| apple-touch-icon.png | 180x180, white tile |
| icon-192.png, icon-512.png | Web-app icons |
| og-image.png | 1200x630 social preview, white background |

## Head tags
```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:image" content="/og-image.png">
```

## Limits (honest)
- Raster only: the supplied file is a PNG, so there is no SVG master. Largest crisp size is about 1048 px wide.
  For print or very large use, ask the designer for the original vector file.
- Not used: `Abstract_Navy_D-N_Monogram_Emblem` (dropped by decision).
