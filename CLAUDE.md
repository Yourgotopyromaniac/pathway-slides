# CLAUDE.md

Guidance for working on the Pathway pitch deck. Read this before writing copy or editing code.

## What this is

The slides for Pathway's Checkpoint 3 presentation at the Rise Academy Startup Sim. They take 2 minutes and then hand over to a live demo of the product. A presenter talks over every slide, so the slides back up what is said rather than repeat it.

Plain HTML, CSS and JS: `index.html` holds the slides, `styles/deck.css` the styles, `scripts/deck.js` the navigation and timer, `scripts/team.js` the team. No build step; Vite is only a dev server. See `README.md` for running and editing.

## Copy

### Voice

Pathway's voice is plain, honest and specific. It talks to students and graduates as capable people making a real decision. It helps; it doesn't hype.

- **Plain words.** Write what a student would say out loud. No startup jargon ("leverage", "seamless", "empower", "revolutionise", "ecosystem", "one-stop shop").
- **Specific over grand.** Name the thing: "an ordered roadmap with curated resources", not "a smarter way to learn".
- **Honest by default.** Say what the product does today. A planned feature goes on the roadmap slide, marked as planned.
- **British spelling**, as in the app: catalogue, programme, personalised, visualisation.

### Headlines

A slide's headline is the one line the audience should remember from it.

- **State the point**, not the topic. "Others solve a piece. We join them up." beats "Competitive landscape". The eyebrow above it already names the topic.
- **One idea, about eight words at most.** It must read in the two seconds before the presenter starts talking.
- **Sentence case, ending in a full stop.** No title case and no exclamation marks.
- **Highlight the payoff with `<em>`**: one phrase, at the end of the line.
- **No wordplay that needs explaining.** Echoing the brand line "Map it." is fine. Other puns aren't.

### Body copy

- **Captions, not sentences.** Card and list text is one line, about ten words at most.
- **Parallel lists.** Items in a list share a shape: all start with a verb, or all are noun phrases.
- **Talk to the user as "you" and the team as "we".** Never "users" or "customers" on a slide.

### Numbers and claims

The deck must survive a judge asking "where's that from?".

- **Every figure needs a source line**: source, period and geography, in the `footnote` style. A figure without a source stays out.
- **Never invent figures, competitor features, quotes or testimonials.** Leave placeholders (`00M`, `Competitor A`) clearly fake until the real value is checked.
- **Product counts** (careers, steps, users) come from production at the time of presenting, not from estimates.
- **The product's own rules apply on slides too.** These follow the "Claims to avoid" table in `Pathway-frontend/GTM-PLAN.md`:

| Don't say | Say instead |
| --- | --- |
| "Get a job", "land your dream role", "job-ready" | "Know what to learn next", "your next step is clearer" |
| "Your skill score", "you're 80% ready" | "Mark the skills you have" (it's self-reported) |
| A bare salary figure | The figure with its source, period and region |
| "Demand is exploding", "salaries are rising" | The source's own projection, with its date and region |
| "Verified opportunities" | "Openings linked to each career" |
| "Personalised recommendations from your skills" | "Filter careers by your level and interests" |
| "Learn on Pathway", "Pathway courses", "certified" | "Curated resources from other providers" |
| Mentors, iOS, an open beta or the AI career guide as if available | Show them only on the roadmap slide, as planned. The web and Android apps launch together |

## Comments

Write self-explanatory code and let it stay that way.

- No comments restating what the code obviously does. A file should almost never have more comment lines than code.
- Keep comments brief and plain. Explain *why* when it's non-obvious, not *what*.
- `TODO:` / `FIXME:` notes are fine where work is deferred.
- Prefer a clear name or a small refactor over a comment that explains confusing code.
- Remove dead code you introduce. Don't leave commented-out blocks behind.

## Layout

- Every slide is drawn on a fixed 1920 × 1080 canvas that scales to the window. Sizes in CSS are canvas pixels.
- Brand tokens at the top of `deck.css` are copied from `Pathway-frontend/src/index.css`. Use them rather than new hex values.
- Each slide's speaking time is its `data-seconds`. The deck's total is 120 seconds; the rehearsal timer reads both.
