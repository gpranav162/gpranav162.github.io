# gpranav162.github.io

Source for my portfolio. It's a static Next.js site in a comic-panel style, deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Where things live

| What | File |
|---|---|
| Catchphrase, hello text, "Now" panel, About text, lab/university panels, positions, trophy case, skills, publications | `content/site.ts` |
| One write-up per project | `content/projects/<slug>.md` |
| Photos and videos | `public/media/…` (see below) |
| Resume | `public/resume.pdf`: just overwrite the file |
| Colours, fonts, panel styles | `app/globals.css` (palette tokens at the top) |
| The four live home-page panels | `components/thumbs/` |

**To add a project:** copy any `.md` in `content/projects/`, rename it (the file name becomes the URL), and edit the header. `order` sets its position on /projects. Comments like `<!-- TODO -->` never show on the site.

**To add a publication:** add an entry at the top of `publications` in `content/site.ts`. Put the PDF in `public/papers/`.

## Adding photos and videos (no code needed)

Files are picked up automatically by name. Until a file exists, a comic-style placeholder is drawn in its place, so it's safe to deploy anytime. Photos get the colour-halftone comic treatment automatically.

**Projects**: `public/media/<project-slug>/`

| File | Where it shows up |
|---|---|
| `cover.jpg` (or `.png`, `.webp`, `.mp4`…) | The project's thumbnail on the Projects page |
| everything else, e.g. `01-first-walk.mp4`, `02-hardware.jpg`, `03-sim.mp4` | The **media reel** at the top of the project page. They play one after another in file-name order: photos stay up for about 4.5 s, videos play to the end, then it loops. The caption comes from the file name (`02-hardware` → "Hardware"). |
| `<name>-poster.jpg` | Optional still frame shown while `<name>.mp4` loads |
| `<name>.youtube` | A text file containing a YouTube link: shown in the reel as an embedded video |

Project slugs: `quadruped-rl`, `lidar-odometry`, `drone-swarm`, `opensim2mujoco`, `tap-to-brake`, `sentry-drone`, `armlab`, `disco-twin`.

**About page**: `public/media/about/`

| File | Panel |
|---|---|
| `headshot.jpg` | Your photo (home + about) |
| `interests.jpg` | "Legged robots, mostly" |
| `umich.jpg`, `osl.jpg`, `iitm.jpg`, `iisc.jpg`, `thryv.jpg`, `nitt.jpg` | The six experience/education panels |
| `rmi.jpg`, `springer.jpg` | The two positions-of-responsibility panels |

Supported formats: `mp4 webm mov jpg jpeg png webp gif avif svg`. If a video and an image share a name, the video wins. While running `npm run dev`, each placeholder prints the exact file path it's waiting for.

### Keep files small

GitHub rejects files over 100 MB, and big files make the site slow on phones. Aim for **under 8 MB per clip** and **under 500 KB per photo**. With [ffmpeg](https://ffmpeg.org/) installed (`winget install Gyan.FFmpeg`):

```bash
# 15-second, 1280px-wide, silent, web-friendly clip (usually 2-8 MB)
ffmpeg -ss 0 -t 15 -i input.mp4 -vf "scale=1280:-2,fps=30" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart 01-first-walk.mp4

# shrink a photo to 1600px wide
ffmpeg -i photo.jpg -vf "scale='min(1600,iw)':-2" -q:v 4 02-hardware.jpg
```

For anything long (full demo videos, talks), upload to YouTube as *Unlisted* and use a `.youtube` file.

## Run it locally

On Windows PowerShell, use `npm.cmd` instead of `npm` (or run from Git Bash / Command Prompt).

```bash
npm install
npm run dev        # http://localhost:3000, placeholders show which media file they expect
npm run build      # production build into ./out (exactly what GitHub Pages serves)
```

## Deploying

Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site in about 2 minutes. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Credits

The comic-panel system (extruded panels, hand-drawn rule masks, halftone background) follows [senthurayyappan.com](https://senthurayyappan.com) by Senthur Ayyappan ([source](https://github.com/senthurayyappan/senthurayyappan.github.io), Apache-2.0). The palette, wordmark, fonts, interactive panels and content are this site's own.
