# Adding work without editing code

There are two ways. Both end the same way: `content/work.json` changes and `scripts/build.mjs` rewrites the pages.

## Way 1: files and one command (works today, no accounts)

See "Add or change work" in the README. There is no login and no upload form. You copy files into `assets/media/clips/`, edit `content/work.json`, run `node scripts/build.mjs`, and deploy. Version control (Git) is your history and your undo.

This way is not an upload CMS. Nothing is uploaded through a web page.

## Way 2: Decap CMS with real login (needs one time setup)

Files: `admin/index.html`, `admin/config.yml`, `netlify.toml`.

Setup in Netlify:
1. Put the project in a Git repository (GitHub, GitLab or Bitbucket) and deploy it from there.
2. Site configuration, Identity: enable it. Set registration to "Invite only".
3. Identity, Services: enable Git Gateway.
4. Identity: invite the editors by email.
5. Open `https://YOUR-SITE/admin/`. If an invite email opens the home page instead, add the same `#invite_token=...` text to the `/admin/` address.

What editors can do: add, edit and delete entries, upload a video and a poster, write the description and alt text, set the card label, mark an entry as published or hidden, and move entries through Draft, In review and Ready before publishing. Saving commits to Git, Netlify rebuilds, and the build runs `node scripts/build.mjs`, which regenerates the pages.

Safety built in:
- Login is Netlify Identity, invite only. No password or key is stored in the project.
- `scripts/build.mjs` rejects a bad entry: missing fields, a path outside `assets/`, a video that is not MP4 or WebM, a poster that is not an image, a missing file, a duplicate slug. A rejected build leaves the live site unchanged.
- The editor form limits video size to 25 MB.

Limits you should know:
- This has not been run against a live Netlify site from here. Treat the first login as a test.
- Large videos make the Git repository heavy. For files over about 25 MB, use Netlify Large Media or host the video elsewhere and compress it first.
- Decap does not make posters or measure duration. Enter the duration in seconds and upload a poster.
- Decap loads from `unpkg.com`, pinned to version 3.1.10.

## Rights rule

Only publish work DINORT owns or has written permission to show. Write that in the entry's `rights` field (it is not shown on the site). Use the optional `kind` line only when it is true, for example "Client project".
