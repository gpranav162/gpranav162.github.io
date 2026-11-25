# gpranav162.github.io

Source for my portfolio. It's a static Next.js site, deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Where things live

| What | File |
|---|---|
| Name, tagline, links, "Now" panel, experience, publication, honors, skills, About text | `content/site.ts` |
| One page per project (text + summary box) | `content/projects/<slug>.md` |
| Photos and videos | `public/media/<slug>/` (see below) |
| Resume | `public/resume.pdf`: just overwrite the file |
| Colours and fonts | `app/globals.css` (tokens at the top) |

To add a project, copy any `.md` file in `content/projects/`, rename it (the file name becomes the URL), and edit the header. `featured: 1-4` puts it on the home page; `order` sets its position on /projects. Comments like `<!-- TODO -->` never show on the site.

## Adding photos and videos (no code needed)

Each project has a folder: `public/media/<slug>/`. Files are picked up automatically by name, so you never touch code.

| File name | Where it shows up |
|---|---|
| `cover.mp4` / `cover.jpg` / `cover.gif` … | Card on the home page + top of the project page. A video autoplays muted and loops while on screen. |
| `cover-poster.jpg` | Optional still frame shown while `cover.mp4` loads |
| `<slot>.<ext>` | In the text, wherever the markdown says `![caption](<slot>)`. Each project page already has slots (e.g. `hardware-walk`, `rig`, `formation`). |
| `<slot>.youtube` | A plain text file containing a YouTube link: embeds the video in that slot instead of hosting it |
| anything else, e.g. `01-first-flight.jpg` | Added to a "More from the build" gallery at the end. The caption comes from the file name (`01-first-flight` → "First flight"). |

Supported: `mp4 webm mov jpg jpeg png webp gif avif svg`. If both a video and an image share a name, the video wins.

While running `npm run dev`, empty slots show a blue dashed box with the exact file name they expect. **On the live site, empty slots are simply hidden**, so it's safe to deploy before every slot is filled.

### Keep files small

GitHub rejects files over 100 MB, and big files make the site slow on phones. Aim for **under 8 MB per clip** and **under 500 KB per photo**. With [ffmpeg](https://ffmpeg.org/) installed (`winget install Gyan.FFmpeg`):

```bash
# 10-second, 1280px-wide, silent, web-friendly loop (usually 2-6 MB)
ffmpeg -ss 0 -t 10 -i input.mp4 -vf "scale=1280:-2,fps=30" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart cover.mp4

# a poster frame from the same clip
ffmpeg -ss 1 -i cover.mp4 -frames:v 1 -q:v 3 cover-poster.jpg

# shrink a photo to 1600px wide
ffmpeg -i photo.jpg -vf "scale='min(1600,iw)':-2" -q:v 4 rig.jpg
```

For anything long (full demo videos, talks), upload to YouTube as *Unlisted* and use a `.youtube` file instead.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000, shows empty media slots
npm run build      # production build into ./out (exactly what GitHub Pages serves)
```

## Deploying

Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site in about 2 minutes. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Design and structure were inspired by [senthurayyappan.com](https://senthurayyappan.com) (Apache-2.0); the visual identity here is my own.
