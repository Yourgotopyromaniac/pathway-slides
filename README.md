# Pathway — pitch slides

The slides for the Pathway presentation. They take about **2 minutes** and then hand over to the live product demo.
They use the same type, colours and artwork as the app's landing page. The copy is placeholder for now: this version is for agreeing on the look.

## Run it

- **Quickest:** double-click `index.html`. It opens in your browser, with nothing to install.
- **While editing:** run `npm install` once, then `npm run dev`. The page reloads whenever you save a file.

Use Chrome or Edge to present, full screen.

## Controls

| Key | Action |
| --- | --- |
| `→` `Space` `Enter` / click | Next slide |
| `←` `Backspace` / click the left third | Previous slide |
| `1`–`9`, `Home`, `End` | Jump to a slide |
| `F` | Full screen |
| `T` | Show the rehearsal timer: time used out of 2:00, and time on this slide against its target |
| `R` | Reset the timer |

Add `#4` to the URL to open on slide 4.

## Running order (about 2:00)

| # | Slide | Target | |
| --- | --- | --- | --- |
| 1 | Title | 0:05 | |
| 2 | The problem | 0:15 | |
| 3 | Value proposition | 0:15 | required |
| 4 | Market size | 0:15 | required |
| 5 | Competitors | 0:15 | required |
| 6 | Standout features | 0:20 | required |
| 7 | Traction & roadmap | 0:15 | optional, cut it first if you're over time |
| 8 | Team | 0:15 | required |
| 9 | Demo hand-off | 0:05 | |

Each slide's target is set by `data-seconds` in `index.html`. The timer reads it from there.

## Editing

- **Copy:** everything is in `index.html`, one `<section class="slide">` per slide, in order. Follow the copy rules in `CLAUDE.md`: plain words, headlines that state the point, and a source for every figure.
- **Team:** names, roles and lead titles are in `scripts/team.js`, one group per column. For headshots, drop square photos into `assets/team/`, named like `ethel-ekiye.jpg`. That folder's README lists every file name. Anyone without a photo keeps the avatar.
- **Competitors:** each column is a `compare__col`. The marks are `#i-yes`, `#i-part` (partly) and `#i-no`.
- **Remove a slide:** delete its `<section>`. The counter and progress bar update on their own.
- **Styles:** `styles/deck.css`. The brand colours at the top are copied from `Pathway-frontend/src/index.css`.

Every slide is laid out on a fixed 1920 × 1080 canvas, which scales to fit any screen. Sizes in the CSS are in canvas pixels.

## Export a PDF (backup copy)

In Chrome, press `Ctrl+P` and choose **Save as PDF**. Set **Margins** to *None* and tick **Background graphics**. You get one slide per page at 16:9.

## Assets

The fonts (Borscha, Neue Montreal, Sour Gummy) and the artwork are copied from `Pathway-frontend/src/assets`. If the brand changes, copy them over again.
