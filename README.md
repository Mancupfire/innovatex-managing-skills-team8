# InnovateX | A Management Turnaround Plan

**Team 8 · Managing Skills · VinUniversity**: board presentation (12 topic slides plus welcome, opening call + video, references and thank-you, target 12 min, max 15 min) plus a landing page that introduces the plan.

- **Website (landing page for the professor):** https://mancupfire.github.io/innovatex-managing-skills-team8/
- **Animated slide deck:** https://mancupfire.github.io/innovatex-managing-skills-team8/deck/ (open one slide directly: [`deck/#slide-11`](https://mancupfire.github.io/innovatex-managing-skills-team8/deck/#slide-11))
- **PDF:** https://mancupfire.github.io/innovatex-managing-skills-team8/InnovateX-Team8-Managing-Skills.pdf (rebuilt from the deck on every push to `main`)
- **Classic deck** (the earlier block-based version): `classic.html`

InnovateX is a fictional organisation. The team plays its new management and asks senior leadership to approve a measurable improvement plan.

| Part | File | What it is |
|---|---|---|
| Landing page | `index.html`, `site/site.css`, `site/site.js` | Company-style scroll story: challenge, eight plan modules, EI chat comparison, follow-one-idea pilot, AI decision sorter, six-week roadmap, KPI dashboard with a Day 0→90 slider, three decisions, team. |
| Slide deck | `deck/index.html`, `deck/deck.css`, `deck/deck.js` | 16 animated 16:9 slides (welcome, opening call + video, 12 topics, references, thank you). Each slide is one `section` with its speaker notes inside (`div class="notes"`). Interactive: slide 3 (Goleman steps), 4 (diagnosis / fix toggle), 9 (follow one idea), 11 (click each KPI). |
| Fonts | `assets/fonts/`, `assets/css/fonts.css` | Self-hosted Bricolage Grotesque, Be Vietnam Pro, JetBrains Mono (OFL). No CDNs. |

Slide owners: 01–02 Nhung · 03–04 Harry · 05–06 Dương · 07–08 HLinh · 09–10 Nhật Minh · 11–12 Thảo Linh. Content comes from the team's script and slide-content documents.

Deck keys: **← / →** next/previous · **Home / End** · **F** present full screen · **N** speaker notes · **T** contents · **P** print.

## Deck maintenance: opening video, timer, references, PDF

Slide order (ids never change, so links like `deck/#slide-09` keep working):
`welcome` → `opening-video` → `slide-01` … `slide-12` → `references` → `thanks`.
A plain visit to `deck/` opens **Welcome**; nothing starts by itself and the timer is stopped. Click **Join the meeting** (or press →) to run the opening slide: a silent "joining the InnovateX meeting" animation (10 s), then the opening video **with sound**. When the video's real `ended` event fires, the deck opens slide 01, where the timer starts. The video in use is `assets/video/opening-web.mp4` (27 s, H.264 + AAC, 7.9 MB) with the poster `assets/video/opening-poster.jpg`; nothing is downloaded until the opening starts.

**Replace the opening video**:

1. Put the file in `assets/video/`, e.g. `assets/video/opening.mp4` (MP4 with H.264 video + AAC audio plays everywhere; keep it reasonably small, GitHub rejects files over 100 MB).
   Optional poster (still frame shown before playing and in the PDF): `assets/video/opening-poster.jpg`, 1600×900.
2. In `deck/index.html`, on the `<section … id="opening-video">` line, set
   `data-video-src="../assets/video/opening.mp4"` and, if you have one, `data-video-poster="../assets/video/opening-poster.jpg"`.
   These are the only settings. Paths are relative to `deck/`, so they work locally and on GitHub Pages.
3. Check it locally (see below), commit, push.

- **Animation length:** `INTRO_MS` near the top of the opening section in `deck/deck.js` (10000 ms). All stages scale with it: join screen → "Joining InnovateX meeting…" → meeting grid ("Connected") → "The meeting is starting" → video.
- **Sound:** the video is played unmuted at full volume and never silently. Browsers may still refuse sound if no one has clicked or pressed a key on the page; then a **Play video with sound** button appears, and one click plays it with sound.
- **Skip to presentation** (top right, during the animation and the video) stops everything and opens slide 01.
- **Coming back** (←, Contents, or a direct `#opening-video` link) shows the join screen with **Join now** / **Replay opening**; nothing plays until it is clicked. Leaving the slide cancels the animation and pauses the video.
- **If the video cannot load**, a message offers **Retry** and **Continue to presentation**.
- While the video has focus, Space and the arrow keys control the player (press **Esc** to give them back to the deck). The PDF shows the meeting screen with an "Opening video" caption.

**Presentation timer** (top right, outside the slide so it never covers the QR code or titles; not printed):

- Counts up from 00:00. It starts by itself the first time a topic slide (`slide-01` … `slide-12`) is shown, including when the deck is opened directly at e.g. `#slide-09`. The video and Welcome slides do not start it.
- Once started it keeps running through all navigation (back to slide 01, the video, Welcome, References, Thank you) and while the tab is in the background. It is computed from timestamps.
- ⏸/▶ pauses and resumes. ↺ resets to 00:00 and stays paused: only ▶ starts it again, and moving between slides does not.
- Reloading the page starts a fresh session at 00:00 (nothing is stored).

**References**: one list, `content/references.js` (APA 7, alphabetical), feeds the deck's References slide and its speaker notes and the website's *References and sources* list (`index.html#sources`). To add or change a source, edit only that file (keep it valid JSON inside the brackets), and put a short author–year citation on the slide or section where the claim appears.

**Preview locally**

```bash
python3 -m http.server 8000
# deck: http://localhost:8000/deck/   ·   one slide: http://localhost:8000/deck/#slide-09   ·   website: http://localhost:8000/
```

**Regenerate the PDF**: `python3 scripts/build_pdf.py` (one page per deck slide, currently 16; needs Chrome/Chromium). CI rebuilds it on every push to `main`, so the PDF linked on the website always matches the deck after deploying. If headless Chrome hangs on your machine, use *Print / Save as PDF* in the deck instead (Landscape, margins *None*, *Background graphics* on). The print layout hides the toolbar, timer and Continue button.

> The sections below describe the classic block-based deck (`classic.html` + `content/slides/*.js`), kept for reference.

## Run it locally

No install or build step. Either double-click `index.html`, or (needed for the *Download PDF* button) serve the folder:

```bash
python3 -m http.server 8000
# website: http://localhost:8000/  ·  deck: http://localhost:8000/deck/#slide-09  ·  classic: http://localhost:8000/classic.html
```

Keys: **← / →** (or PageUp/PageDown, clicker) previous/next · **Home / End** first/last · **F** full screen · **N** speaker notes · **T** contents · **P** print.
When a button on a slide (e.g. *Follow one idea*) has focus, arrow keys don't change slide. Press **Esc** to hand the keys back.

Presenting: open the site on the laptop, press **F**. Notes (**N**) only show outside full screen and never print. To rehearse one part, open **Contents** or use its link, e.g. `#slide-11`.

## Edit a slide or its speaker notes

Each slide is **one file** in `content/slides/`. You never need to touch `assets/`. Change only the text between quotes `"…"` or backticks `` `…` `` and keep commas, brackets and braces.

| Field | What it is |
|---|---|
| `status` | `"awaiting"` while content is missing, `"final"` once the team has approved it. The deck and PDF say *Draft* until all 12 are `"final"`. |
| `title` | Headline: one sentence that states the slide’s main message. |
| `lead` | Optional one-line takeaway under the title (`""` for none). |
| `blocks` | The slide body (see below). While it is empty and `status` is `"awaiting"`, the slide shows an “Awaiting …’s content” box. |
| `sources` | `{ text: "Author (Year). Title…", url: "https://…" }`. Shown in the slide footer. |
| `footnote` | Small italic line in the footer, e.g. assumptions. |
| `notes` | Speaker notes in English between backticks. A blank line starts a new paragraph. The notes panel shows the word count and estimated time. |

### Slide content blocks

Copy any of these into `blocks: [ … ]`, separated by commas. `**text**` makes text bold.

```js
// 2–4 cards side by side (slide 9 uses this)
{ type: "cards", numbered: true, items: [
  { heading: "First idea",  points: ["Short point", "Short point"] },
  { heading: "Second idea", text: "One short sentence." }
] },

// Bullet list
{ type: "bullets", heading: "Optional heading", items: ["Point one", "Point two"] },

// Highlighted one-line message
{ type: "callout", label: "Key message", text: "what we want leadership to remember." },

// Paragraph
{ type: "text", text: "A short paragraph." },

// Table (slide 10 uses this)
{ type: "table", columns: ["KPI", "Baseline", "Target", "Owner"],
  rows: [["Return rate", "20%", "16%", "Support lead"]] },

// Decision rule with labelled options
{ type: "decision", label: "Decision rule", tag: "Proposed targets", options: [
  { verdict: "Expand", symbol: "▲", text: "if …" },
  { verdict: "Stop",   symbol: "■", text: "if …" }
] }
```

If a file has a typo, the website shows a *“This slide’s file has an error”* slide that names the file and line, and the GitHub Actions check fails with the same message.

## Give one member one slide (GitHub web, no coding)

1. The repo owner invites them (**Settings → Collaborators → Add people**).
2. Send them the link to their file from the table above.
3. They click the **pencil (Edit this file)**, change the text, then click **Commit changes…**. For review first, choose *Create a new branch and start a pull request*.
4. Open the **Actions** tab. A green check means the slide files load and the PDF was rebuilt. A red cross means there is a typo; the log names the file and line.

## Export the PDF

Needs Python 3 and Google Chrome or Chromium (`--chrome PATH` if it is not found automatically):

```bash
python3 scripts/build_pdf.py                  # → InnovateX-Team8-Managing-Skills.pdf (one 16:9 page per slide)
python3 scripts/build_pdf.py --require-final  # fails unless all 12 slides are "final"
```

It renders the same website files with the print stylesheet. Navigation, notes and buttons are hidden, and the slide 9 example prints as a static line. It then checks that the PDF has one page per slide. *Print / Save as PDF* in the browser uses the same print layout (choose *Landscape*, margins *None*, and enable *Background graphics*).

## Deploy

`.github/workflows/pages.yml` runs on every push to `main`:

- **Always:** checks the slide files, exports the PDF, and attaches it to the run as the **`slides-pdf`** artifact (Actions → latest run → Artifacts).
- **When Pages is on:** publishes the site and the fresh PDF to GitHub Pages, so the website’s *Download PDF* always matches the slides. All paths are relative, so it works under `https://<user>.github.io/<repo>/` and on deep links like `…/#slide-09`. Fonts are self-hosted and there are no CDNs.

GitHub Pages is **on** (Settings → Pages → Source: *GitHub Actions*; repository variable `PAGES_ENABLED=true`). After a commit to `main`, the site and PDF update in about 1–2 minutes. To redeploy without a change: **Actions → Build PDF and deploy to GitHub Pages → Run workflow**, or

```bash
gh workflow run pages.yml --repo Mancupfire/innovatex-managing-skills-team8
```

To pause deploying (e.g. if the repo goes private again on a plan without Pages), set `PAGES_ENABLED` to `false`. The PDF artifact keeps being built.

## Files

```
index.html                 page shell
content/deck.js            deck title, subtitle, and the list of slide files in order
content/slides/NN-*.js     one file per slide: text, sources, notes, status
assets/css/deck.css        layout, 16:9 canvas, mobile and print styles
assets/js/deck.js          rendering, navigation, notes, contents, example dialog
assets/fonts/              Inter (SIL Open Font License, see Inter-LICENSE.txt)
scripts/build_pdf.py       PDF export and checks
```
