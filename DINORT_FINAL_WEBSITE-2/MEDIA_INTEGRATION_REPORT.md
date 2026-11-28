# Media integration report

Date: 2026-10-30. This lists what was received, what each file is (from looking at frames and probing the files), and where it went. Machine readable version: `asset-manifest.json`.

## Summary

- 31 files received. 13 distinct videos, 12 of which were placed on the site (one screen recording was held back). 1 logo chosen. 8 other images (the emblem, 5 website design references, 2 stock-looking images) and 1 3D model not published. 6 files are exact duplicates. 1 ZIP was sent by mistake.
- Every published video was supplied by the owner and made with AI video tools (the file names carry the tool names and the words DINORT STYLE LOCK or GLOBAL STYLE LOCK). That is kept in the records, not printed on the site, by the owner's request. The site does not present them as client projects.
- Audio was removed from every published video. The sources carried audio of unknown origin and the site must not play sound on load.
- Original source files are not in the ZIP (the uploads total 133 MB with duplicates). The ZIP holds only the optimized files the site uses.

## Where the media went

| Clip | Discipline | Length | Pages |
|---|---|---|---|
| dinort-title-sequence | brand | 2.4 s | index.html (selected work strip), work.html, work.html only |
| stories-in-motion | film | 4.2 s | index.html (selected work strip), studios.html, work.html |
| film-and-sound | film | 7.4 s | studios.html, work.html |
| stage-and-signal | film | 9.6 s | index.html (selected work strip), studios.html, work.html |
| digital-fabrication | animation-3d | 6.6 s | index.html (selected work strip), studios.html, work.html |
| ideas-into-reality | animation-3d | 2.9 s | studios.html, work.html |
| architecture-concept | architecture | 8.8 s | architecture.html, index.html (selected work strip), work.html |
| digital-products | ai-software | 7.6 s | ai-software.html, work.html |
| data-dashboards | ai-software | 5.0 s | ai-software.html, work.html |
| connected-devices | ai-software | 8.6 s | ai-software.html, work.html |
| ideas-begin-here | brand | 2.1 s | work.html, work.html only |
| brand-end-card | brand | 5.0 s | work.html, work.html only |

Showreel: `index.html`, the dark section "One studio. Every frame." Poster, 720p and 480p files, six chapter buttons and a text description sit under the video. Edit list with source timecodes: `docs/SHOWREEL_EDIT.md`. 12 segments, 61.5 s.

Logo: navy lockup in every nav and the home hero, white lockup in footers, mark only for favicons. Social card `og-image.png`. Favicons and touch icon at the site root.

Pages with no media, on purpose: Interactive (no gameplay or interactive capture was supplied), Academy (no teaching footage), Research, About, Partner, Privacy. They stay text only rather than borrow unrelated clips.

## Every file received

| File | Size | Facts | Class | Status | What it shows | Placement or decision |
|---|---|---|---|---|---|---|
| 4363aa359f1d22782993d00ce397a6ca.webp | 0.0 MB | 456x342 | THIRD_PARTY_REFERENCE | REFERENCE_ONLY | Website design shot: health app landing page with a phone mockup on a cloud background. | style reference only. Not published. |
| 6661ab67a75fce245f8d5e8a6899f076.webp | 0.0 MB | 456x342 | THIRD_PARTY_REFERENCE | REFERENCE_ONLY | Website design shot: real estate site with a timber house and statistics. | style reference only. Not published. |
| Abstract_Navy_D-N_Monogram_Emblem__1_.png | 0.4 MB | 1672x941 | DINORT_OWNED | DROPPED_BY_DECISION | The D N monogram alone, navy, on white. Same mark that sits inside the chosen lockup. | not used, by the owner's decision to use the DINORT Group lockup. |
| Abstract_Navy_D-N_Monogram_Emblem__1__1.png | 0.4 MB | 1672x941 | DINORT_OWNED | NOT_USED_DUPLICATE | Byte-identical duplicate of the emblem above. | not used |
| Aplle_watch_animation.glb | 23.0 MB |  | UNVERIFIED | BLOCKED_RIGHTS_AND_SIZE | glTF binary exported from Blender 4.5: a smartwatch product model named Apple Smart Watch inside a studio rig (softboxes), 40 meshes, 216,646 vertices, 24 textures (about 15 MB of images), 4 animations (two of 4.33 s). 23 MB. | not published and not copied into the ZIP. Reasons: Apple product likeness with no stated author or license, and 23 MB would break the page weight budget. To use it: confirm rights, compress textures (for example gltf-transform optimize), then add a viewer. |
| Aplle_watch_animation_1.glb | 23.0 MB |  | UNVERIFIED | NOT_USED_DUPLICATE | Byte-identical duplicate of Aplle_watch_animation.glb. | not used |
| DINORT_FINAL_WEBSITE.zip | 0.2 MB |  | DINORT_OWNED | INPUT_SOURCE | The Stage 3 website source (13 HTML pages, docs, manifest, sitemap, robots). | This was the starting point. Every claim in its reports was re-checked against the files. |
| Minimalist_Dinort_Group_Logo.png | 1.3 MB | 1672x941 | DINORT_OWNED | INTEGRATED | DINORT Group logo (D N mark above DINORT and GROUP), navy on an opaque light grey patterned background. | Chosen logo. Background removed by luminance to alpha (single colour logo). Used in every nav, the home hero and as source for favicons and the social card. Original kept in assets/brand. |
| Recording_2026-04-18_120352.mp4 | 3.9 MB | 1182x624, 9.53 s, 30.0 fps | UNVERIFIED | BLOCKED_RIGHTS | Screen recording of a white sculptural villa model turning in a 3D viewer. The viewer overlay shows a SAVE VIEW button. Who made the model and the viewer is not stated. | not published. Architecture page uses the architecture-concept clip instead. Publish only after confirming DINORT made or licensed the model. |
| Recording_2026-04-18_120352_1.mp4 | 3.9 MB | 1182x624, 9.53 s, 30.0 fps | UNVERIFIED | NOT_USED_DUPLICATE | Byte-identical duplicate of Recording_2026-04-18_120352.mp4. | not used |
| a_DINORT_STYLE_LOCK__E.mp4 | 9.1 MB | 1920x1088, 10.1 s, 48.0 fps | DINORT_OWNED | INTEGRATED | Starts with the DINORT Group logo on an opaque patterned background (0 to 3.3 s), then a close view of a 3D printer building a white faceted polyhedron on a navy set. | clip digital-fabrication (src 3.4 to 10.0 s); showreel segment 6 (src 3.5 to 9.5 s). Logo intro cut because the pattern background is baked in. |
| a_DINORT_STYLE_LOCK__E__2_.mp4 | 5.1 MB | 1280x720, 10.08 s, 24.0 fps | DINORT_OWNED | INTEGRATED | A wireframe floor plan resolves into a white building model with glass walls and visible interior floors, turning on a navy reflective base. Logo flash on an opaque background at the very start. | clip architecture-concept (src 1.3 to 10.0 s); showreel segment 8 (src 1.4 to 9.6 s). First 1.3 s cut (opaque logo frame). |
| dreamina-seedance-2_0-720p_b_GLOBAL_STYLE_LOCK_____1_.mp4 | 2.1 MB | 1280x720, 5.06 s, 24.0 fps | DINORT_OWNED | INTEGRATED | Kinetic typography: white cubes and blocks assemble around the words Turn Ideas Into Reality and From Concept To Creation on navy. Text is partly hidden by the blocks near the end. | clip ideas-into-reality (src 1.6 to 4.4 s); showreel segment 7. Tail cut where the text breaks. |
| dreamina-seedance-2_0-720p_b_GLOBAL_STYLE_LOCK_____1__1.mp4 | 2.1 MB | 1280x720, 5.06 s, 24.0 fps | DINORT_OWNED | NOT_USED_DUPLICATE | Byte-identical duplicate of the file above. | not used |
| files__3_.zip | 1.4 MB |  | THIRD_PARTY_REFERENCE | NOT_RELEVANT | ZIP containing two unrelated archives (xr-system v1.2.0 and xr-mobile-app v1.0.0): a point of sale backend and mobile wrapper. No DINORT website content. The owner confirmed it was sent by mistake. | not used and not included. |
| flux-3-video_b_GLOBAL_STYLE_LOCK___.mp4 | 2.2 MB | 1280x704, 10.04 s, 24.0 fps | DINORT_OWNED | INTEGRATED | Line drawn browser, phone and dashboard screens assemble under Built for what's next, Web, Mobile, Dashboards, then wipe out. | clip digital-products (src 1.0 to 8.6 s); showreel segment 9 (src 1.2 to 7.4 s). |
| flux-3-video_b_GLOBAL_STYLE_LOCK_____2_.mp4 | 2.2 MB | 1280x704, 10.04 s, 24.0 fps | DINORT_OWNED | NOT_USED_DUPLICATE | Byte-identical duplicate of flux-3-video_b_GLOBAL_STYLE_LOCK___.mp4. | not used |
| gemini-omni-1-1-flash_b_GLOBAL_STYLE_LOCK___.mp4 | 2.3 MB | 1280x720, 5.01 s, 24.0 fps | DINORT_OWNED | INTEGRATED | Title sequence: DINORT Group, Creative Technology, Innovate Design Develop, Discover the future, with a burst of white shards. Overlapping duplicate text in the first 1.5 s. | clip dinort-title-sequence (src 2.0 to 4.4 s); showreel segment 2. |
| gemini-omni-1_1-flash_b_DINORT_STYLE_LOCK__E__2_.mp4 | 4.4 MB | 1280x720, 10.03 s, 24.0 fps | DINORT_OWNED | INTEGRATED | White and metal smart devices linked by glowing white lines, ending on a top down network map with charts. | clip connected-devices (src 0.0 to 8.6 s); showreel segment 11 (src 0.3 to 6.8 s). |
| gemini-omni-flash_b_GLOBAL_STYLE_LOCK_____1_.mp4 | 2.5 MB | 1280x720, 5.03 s, 24.0 fps | DINORT_OWNED | INTEGRATED | A line draws through a circuit pattern, then bold white capitals read Ideas Begin Here over navy hexagons. Duplicate overlapping text early on. | clip ideas-begin-here (src 2.9 to 5.0 s). Not in the showreel (same message as Turn Ideas Into Reality). |
| gemini-omni-flash_b_GLOBAL_STYLE_LOCK_____1__1.mp4 | 2.5 MB | 1280x720, 5.03 s, 24.0 fps | DINORT_OWNED | NOT_USED_DUPLICATE | Byte-identical duplicate of gemini-omni-flash_b_GLOBAL_STYLE_LOCK_____1_.mp4. | not used |
| kling-v3_b_DINORT_STYLE_LOCK__E.mp4 | 12.8 MB | 1920x1080, 5.04 s, 24.0 fps | DINORT_OWNED | INTEGRATED | Three layered glass-like dashboard panels with block graphics, bar charts and a line graph over a dark studio floor. | clip data-dashboards (src 0.0 to 5.0 s); showreel segment 10 (src 0.3 to 4.9 s). |
| minimax-h3-max_a_GLOBAL_STYLE_LOCK_____1_.mp4 | 7.1 MB | 1344x768, 10.14 s, 24.0 fps | DINORT_OWNED | INTEGRATED | Title card: a white frame outline opens around Stories in Motion, Film and Cinematic Video, with the label Media and Entertainment. | clip stories-in-motion (src 4.6 to 8.8 s); showreel segment 3. |
| minimax-h3-max_b_DINORT_GROUP___PREMI.mp4 | 6.0 MB | 1344x768, 10.14 s, 24.0 fps | DINORT_OWNED | INTEGRATED | Brand end card: logo reveal, then logo with the line Creative vision. Intelligent technology., two call and WhatsApp numbers and the address Norrsken House, Kigali. | clip brand-end-card (src 3.6 to 8.6 s); showreel segments 1 (src 0.5 to 2.1 s) and 12 (src 3.6 to 8.6 s). Phone numbers appear only inside this video; they were not copied into page text. |
| minimax-h3-max_b_DINORT_STYLE_LOCK__E__2_.mp4 | 8.2 MB | 1344x768, 10.14 s, 24.0 fps | DINORT_OWNED | INTEGRATED | A white stage with a navy back wall, a line drawn figure that turns into a white waveform, ending on a wide auditorium. | clip stage-and-signal (src 0.4 to 10.0 s); showreel segment 5 (src 3.0 to 9.6 s). |
| preview__5_.webp | 0.1 MB | 1456x839 | THIRD_PARTY_REFERENCE | REFERENCE_ONLY | Screenshot collage of dark themed website designs (an email for developers page, a project planning tool page, a link analytics dashboard) with heading size notes. | style reference only. Not published. |
| preview__8_.webp | 0.2 MB | 1456x819 | UNVERIFIED | BLOCKED_RIGHTS | Abstract blue particle field with radiating dotted lines and bokeh. No author or license given; looks like a stock or wallpaper image. | not published. Could serve as a hero background if the owner confirms the license. |
| preview__9_.webp | 0.1 MB | 1456x819 | UNVERIFIED | BLOCKED_RIGHTS | Digitally painted sci-fi scene: a blue night sky, a lake, rocks, a spaceship and a domed base. No author or license given. | not published. Not related to a DINORT discipline. |
| still-701a11f4fef7685770dfa371adaba386.webp | 0.0 MB | 456x342 | THIRD_PARTY_REFERENCE | REFERENCE_ONLY | Website design shot: Make Complex Data Human Readable, with a 3D sensor object. | style reference only. Not published. |
| still-7936ef340123a979d5072eb308bed8a5.webp | 0.0 MB | 456x342 | THIRD_PARTY_REFERENCE | REFERENCE_ONLY | Website design shot: a matcha drink product page. | style reference only. Not published. |
| wan2_6-t2v_a_DINORT_STYLE_LOCK__E.mp4 | 6.9 MB | 1920x1080, 8.03 s, 30.0 fps | DINORT_OWNED | INTEGRATED | A film strip frame, a white silhouette, a large white waveform, then a pen drawing a signal on a drafting table among floating shapes. | clip film-and-sound (src 0.0 to 7.4 s); showreel segment 4. |

## Open follow ups for the owner

1. Play the showreel once in a normal browser (H.264 could not be played in the test browser).
2. Confirm who made the house model in `Recording_2026-04-18_120352.mp4` and the watch model in `Aplle_watch_animation.glb`. If DINORT made them, say so and they can be added (the GLB needs compressing first, it is 23 MB).
3. Confirm the licence of `preview__8_.webp` and `preview__9_.webp` if you want them used as backgrounds.
4. If any clip later becomes a real client project, set its `kind` line and add the client only with written permission.
5. The website design reference images were used only to understand the style you like. Nothing from them is on the site.
