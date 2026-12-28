# Portfolio Website - Site Guide & Session Notes

> Hand this file to an AI agent (or read it yourself) for fast, complete context
> on this site: what it is, how it works, what is on each page, the formatting
> and voice conventions, and the exact playbook for adding a project or editing
> existing pages. Keep it current: when the site changes, update the relevant
> section and add a dated entry to the Session Log at the bottom.
>
> House rule, applies everywhere: NO em dashes in any copy. This file avoids them
> too. Use commas, colons, periods, or parentheses instead.

---

## 1. What this is

Ray Labra's personal portfolio site (Product Manager). It introduces Ray and
showcases a handful of self-built web apps, each with a written case study and a
live, embedded demo.

- **Live URL:** https://www.labrarf.com (the `CNAME` file pins this domain)
- **Host:** GitHub Pages, repo `labrarf-rgb/portfolio-website`, branch `main`
- **Deploy:** push to `main` and GitHub Pages publishes it. There is no build
  step and no CI. A CDN sits in front, so CSS or HTML changes can take a minute
  and may need a hard refresh (Cmd+Shift+R) to show.

## 2. How it works (stack)

Plain static site. No framework, no bundler, no dependencies, no package.json.
Just hand-written HTML files that share one stylesheet and one script. Two
pages opt out of that on purpose, `contact.html` and `privacy.html`: both are
fully self-contained so they can be opened in a bare tab or an Android WebView
(see their notes in section 5).

- **`styles.css`** - all styling for every page. Design tokens are CSS variables
  on `:root` (light) and `[data-theme="dark"]` (dark). Fonts are Google Fonts
  `Raleway` (display) and `Nunito` (body), imported at the top of the file.
  Each token carries its source `oklch()` value as a comment. Dark is its own
  lightness ladder at hue 75, not an inversion of light: the page floor sits at
  L 0.22 and each surface above it steps up (`--surface` 0.26, `--card-hover`
  0.30). Keep that ordering if you add a surface. Light has almost no headroom
  above `--surface`, so hover elevation there comes from `--shadow-lift`, a
  warm-tinted shadow, rather than from a lighter background.
- **`script.js`** - two behaviors, loaded at the bottom of every page:
  1. **Theme toggle.** Reads/writes `localStorage["theme"]`, sets
     `data-theme` on `<html>`. The toggle button is `#theme-toggle`.
  2. **Contact form.** Intercepts `#contact-form` submit and POSTs to Formspree
     (`https://formspree.io/f/mlgvpwqy`). Only present on `index.html`. The
     standalone `contact.html` has its own inline copy of this logic and does
     not load `script.js`.

  Both blocks are wrapped in a null check, because neither element is on every
  page that loads this file. Keep that pattern for anything you add here: one
  unguarded `getElementById` throws on the pages that lack the element, and
  everything after it in the file stops running.
- **Embedding apps.** Each showcased app is its own separately hosted site. The
  portfolio embeds it through a thin full-screen `iframe` wrapper page (see the
  two-page-per-project pattern below). The portfolio does not contain the apps'
  source. Exception: Estoria's *built* app is copied into this repo under
  `estoria/` and served same-origin so its folder-picker features work in the
  embed (see section 5).

## 3. The two-page-per-project pattern

Every project is exactly two files:

1. **`<slug>.html`** - the case study. Shares the header, stylesheet, and script.
   Human-readable writeup of the project.
2. **`<slug>-app.html`** - the embed. A minimal page that is nothing but a
   full-screen `iframe` pointing at the live app. Opened in a new tab from the
   case study's "Open app" buttons.

The embed page is tiny and identical across projects except for `<title>`, the
`iframe src`, and the `iframe title`. Copy an existing one to make a new one.

## 4. File inventory

| File | Purpose |
| --- | --- |
| `index.html` | Home page: About, Featured Projects (2-up grid), Contact form |
| `projects.html` | All Projects: a vertical list of every project. Estoria is always first, then newest first (order rules in section 5) |
| `estoria.html` | Case study: Estoria |
| `estoria-app.html` | Embed: Estoria. **No longer linked** (see 5. "Estoria is not embedded") |
| `unifycrm.html` / `unifycrm-app.html` | Case study + embed: UnifyCRM |
| `drifts-calculator.html` / `drifts-calculator-app.html` | Case study + embed: DRIFTS Calculator |
| `customer-health-score.html` / `customer-health-score-app.html` | Case study + embed: Customer Health Score Dashboard |
| `contact.html` | Standalone, self-contained contact form (served at `/contact`). Reusable in other webapps and Android WebViews. Not linked from site nav. |
| `privacy.html` | Catch-all privacy policy, reusable by every current and future app and web app (served at `/privacy`). Deliberately names no app, so a new project can point at it with no edit. Standalone and self-contained, inline CSS, system fonts, no `styles.css` or `script.js`, so it loads cleanly in a bare tab or an Android WebView. Safe to paste into a Google Play listing. Not linked from site nav. The older per-app policies (`estoria/privacy.html`, `twentyq/privacy.html`) stay as they are, since their store listings already point at those URLs. |
| `flippy-fish.html`, `outpacer.html`, `circle-o-fifths.html`, `music-library-cleaner.html`, `tdl.html`, `xword-puzzle.html`, `reset-nap.html`, `mystical-8-ball.html`, `tic-tac-toe.html`, `my-memory.html`, `garaga.html`, `quick-reader.html`, `flick-stack.html`, `snake.html`, `two-dials.html` | Case studies: Android apps shared through Google Play internal testing. No live app to open, so the button is "Request to test" (see 5. "Android apps") |
| `testers.html` | Tester request form, shared by every Android app. `testers.html?app=<slug>` arrives with that app ticked; people can pick several |
| `styles.css` | Shared styles + design tokens |
| `script.js` | Shared theme toggle + contact form |
| `CNAME` | Custom domain (`www.labrarf.com`) |
| `estoria/` | Built copy of the Estoria app, served same-origin for the embed. Generated by `npm run sync:portfolio` in the estoria repo; never hand-edit. |
| `pace-calculator.html` | Case study: Pace. Links straight to `/pace-calculator/`, no embed wrapper (see 5. "Storage-dependent apps") |
| `pace-calculator/` | Built copy of the Pace app, served same-origin at `/pace-calculator/`. Generated by `npm run deploy` in the pace-calculator repo; never hand-edit. |
| `reader-type.html` | Case study: Reader Type. Links straight to `/reader-type/`, no embed wrapper (see 5. "Storage-dependent apps") |
| `reader-type/` | Copy of the Reader Type app, served same-origin at `/reader-type/`. No build step: it is plain HTML, CSS, and JS copied from the `online-quiz` repo. Refresh by copying `index.html`, `app.js`, `data.js`, `styles.css` over. It carries its own stylesheet but uses this site's tokens, fonts, radius and `theme` storage key, so it should look continuous with the rest of the site. If the site palette changes, that copy needs the same edit by hand. |
| `poem-type.html` | Case study: Poem Type. Links straight to `/poem-type/`, no embed wrapper (see 5. "Storage-dependent apps") |
| `poem-type/` | Copy of the Poem Type app, served same-origin at `/poem-type/`. Same arrangement as `reader-type/`: no build step, plain HTML, CSS and JS copied from the same `online-quiz` repo, where it lives in a `poem-type/` folder beside `reader-type/`. Refresh by copying `index.html`, `app.js`, `data.js`, `styles.css` over. It carries its own stylesheet using this site's tokens, so a palette change needs the same edit by hand. |
| `ttepub.html` | Case study: TTePub. Links straight to `/ttepub/`, no embed wrapper (see 5. "Storage-dependent apps"). The first case study with screenshots (see `images/`). |
| `ttepub/` | Built copy of the TTePub app, served same-origin at `/ttepub/`. Generated by `npm run deploy` in the ttepub repo (`labrarf-rgb/ttepub`, private); never hand-edit. |
| `quick-elimination.html` | Case study: Quick Elimination. Links straight to `/quick-elimination/`, no embed wrapper (see 5. "Storage-dependent apps") |
| `quick-elimination/` | Built copy of the Quick Elimination app, served same-origin at `/quick-elimination/`. Generated by `npm run deploy` in the quick-elimination repo (`labrarf-rgb/quick-elimination`, private); never hand-edit. |
| `3via.html` | Case study: 3via. Links straight to `/3via/`, no embed wrapper (see 5. "Storage-dependent apps"). The page has a `meta name="description"`. |
| `3via/` | Built copy of the 3via app, served same-origin at `/3via/`. Arrives with the app's first `npm run deploy` from the 3via repo; never hand-edit. |
| `mahjong.html` | Case study: Mahjong. Links straight to `/mahjong/`, no embed wrapper (see 5. "Storage-dependent apps"). The page has a `meta name="description"`. |
| `mahjong/` | Built copy of the Mahjong app, served same-origin at `/mahjong/`. Generated by `npm run deploy` in the mahjong repo (`labrarf-rgb/mahjong`, private); never hand-edit. |
| `images/<slug>/` | Screenshots for a case study, as WebP at 1600px wide (2x the 760px column), shown with `figure.case-shot` (`img` + `figcaption`, styled in `styles.css`). Started with `images/ttepub/`. Phone screenshots, on any case study, are 720px wide in `.phone-shots`. Only public or sample content in screenshots. |
| `Backup and Archives/` | Old versions. Ignore for edits. |

## 5. Page anatomy

### Shared header (every page)
Sticky bar inside `.nav-container`: the "Ray Labra" logo on the left (a plain
`<span>` on the home page, an `<a href="index.html">` on subpages), then
`.header-actions` on the right with a Projects icon link, a LinkedIn link, and
the `#theme-toggle` button. The two theme SVGs (`#moon-icon`, `#sun-icon`) are
swapped by CSS based on `data-theme`. `index.html` also has a `.skip-link`.

### `index.html`
- `#about` section: `section-label` "About", `h1` (positioning statement),
  `p.tagline`, an intro `p`, an `h2` "Why this combination works", and a bulleted
  list of strengths.
- `#projects` section: `section-label` "Work", `h2` "Featured Projects", a
  `.grid` of `a.card-link > .card` (each card is `h3` + `p`), and a
  `.view-all-link` to `projects.html`. Keep the featured grid to two cards (it is
  a 2-up grid); rotate which projects are featured rather than overfilling it.
- `#contact` section: `section-label` "Contact", `h2`, and the Formspree form.

### `projects.html`
One `.section` with `section-label` "Work", `h1` "All Projects", an intro `p`,
then a `.project-list` of `.project-list-item` blocks. Each item is:
`.project-meta` (tags) + `h3` (name) + `p` (description) + `a.project-item-link`
("View project") to the case study. Estoria is pinned first by Ray's request.
The bottom is a reserved slot holding the two quizzes as a pair, Reader Type
then Poem Type, in the order they were built and by Ray's request; everything
between them is newest first. A new project goes directly below Estoria unless
told otherwise, not at the very bottom. Twenty Q and then Mahjong follow the
quizzes, as the last web apps before the Android apps, also by Ray's request.

### Case study (`<slug>.html`)
Order of elements inside `<main class="container">`:
1. `<section class="section">` containing, in order:
   - `a.back-link` to `projects.html` ("Back to projects")
   - `span.section-label` ("Featured Project")
   - `h1` (project name)
   - `div.project-meta` with 3 to 4 `span.project-tag`
   - `a.btn.btn-top` ("Open app") to `<slug>-app.html`, `target="_blank"`
   - intro paragraphs (the personal "why I built this" story first)
   - one or more `h2` sub-headings, each followed by `p` and/or `ul`
2. `<section class="embed-section">` ("Live Demo" / `h2` "Try it yourself") with a
   closing `p` and a second `a.btn` ("Open app") to `<slug>-app.html`.

Both "Open app" buttons use the external-link SVG and `target="_blank"`.

### `contact.html` (standalone contact form)
A single self-contained page: all CSS and JS are inline, so it does **not**
use `styles.css` or `script.js`. It exists to be copied into other webapps and
Android WebViews, so it must stay dependency-free (Google Fonts is the only
external asset, and it falls back to system fonts). It is **not** linked from
the site nav; it is reached directly at `/contact` (GitHub Pages serves the
extensionless path from `contact.html`).

It reuses the same design tokens as `styles.css` and posts to the same
Formspree endpoint (`mlgvpwqy`). Theme behavior matches the main site: it
defaults to light and only goes dark on manual toggle, saved under the shared
`localStorage["theme"]` key. It does **not** auto-follow the device
`prefers-color-scheme`. Improvements over the `index.html` form: inline status
+ success state (no `alert()`), a `_gotcha` honeypot, client-side validation,
a configurable endpoint via `?form=<id>`, and optional prefill via
`?name=&email=&message=`.

When you change the shared form or tokens, remember this page has its own copy
and will not pick up edits to `styles.css` / `script.js` automatically.

### `privacy.html` (catch-all privacy policy)
The second standalone page, and self-contained for the same reason as
`contact.html`: a Google Play policy link often opens in a bare tab or an
Android WebView, where site chrome and a font service are liabilities. All CSS
is inline, it uses system fonts (no Google Fonts at all), and it loads neither
`styles.css` nor `script.js`. It is **not** linked from the site nav; it is
reached directly at `/privacy`.

It differs from `contact.html` in one deliberate way: because it has no theme
toggle and no `script.js`, it follows the device's `prefers-color-scheme`
instead of the shared `localStorage["theme"]` key. Its palette is copied from
the per-app policy pages, not from `styles.css`, so a site palette change does
not reach it.

Two rules for editing it:

1. **It must stay app-agnostic.** It names no app and no analytics vendor, so
   a new project can point at it with no edit here. Anything app-specific
   belongs in that app's own notice.
2. **No postal address, ever.** See the 2026-11-16 Session Log entry.

### Embed page (`<slug>-app.html`)
A self-contained page with inline `<style>` that makes a single `<iframe>` fill
the viewport (`width/height: 100%`, no border, `overflow: hidden`). Only the
`<title>`, `iframe src`, and `iframe title` change between projects.

Give the iframe `allow="clipboard-write; clipboard-read"` and `allowfullscreen`.
The embedded app is cross-origin, so any Copy button inside it (which uses
`navigator.clipboard`) only works if the embed page delegates clipboard
permission this way. Without it, copy silently fails on www.labrarf.com even
though it works when the app is opened directly.

Know the limits of `allow`: some browser APIs cannot be delegated to a
cross-origin iframe at all. The File System Access API (folder and file
pickers, used by Estoria's Back up button) has no `allow` token; Chromium
simply blocks it in cross-origin frames. Nothing on the embed page can enable
it. Two ways around it, both in use or documented here:

1. **Serve the app same-origin** (what Estoria does). The built app is
   copied into this repo under `estoria/` and served at
   `www.labrarf.com/estoria/`, rather than from the github.io site. Same origin
   means every picker works. The copy is build output only (do not hand-edit
   it); refresh it by running `npm run deploy` in the estoria source repo,
   which syncs, commits and pushes this repo and then verifies the deploy is
   live.
2. **In-app fallback.** The app detects a cross-origin frame and degrades
   (Estoria falls back to a plain file download). Estoria keeps this code as a
   safety net for any other embedder.

### Estoria is not embedded (2026-08-06)

`estoria.html` links straight to `/estoria/`. It is the one project page that
does not send you to an `*-app.html` iframe wrapper.

Estoria is an installable web app: with a manifest and a service worker, Chrome
gives it its own window and icon and runs it offline. But a browser only ever
offers to install the **top-level** page. `beforeinstallprompt` does not fire
inside an iframe, and the browser's own install menu would target the wrapper,
which carries no manifest of its own. Wrapped, the feature is unreachable.

The wrapper existed only to give the app a URL on this site. Same origin (what
makes the folder picker work) comes from serving `/estoria/` out of this repo,
not from the iframe, so the wrapper bought nothing and cost the install.

`estoria-app.html` stays in place for any old link, and Estoria detects being
framed and offers to reopen itself in a tab. **Any future project that ships a
manifest needs the same treatment:** link it directly, do not wrap it.

### Storage-dependent apps must be same-origin (2026-08-21)

`pace-calculator.html` links straight to `/pace-calculator/`. It is the second
project page with no `*-app.html` wrapper, for a different reason than Estoria.

Pace keeps everything it knows in `localStorage`: projects, targets, and a daily
log built up over months. Browsers treat storage in a cross-origin iframe as
third-party. Chrome partitions it by top-level site, and Safari blocks it
outright under ITP. Wrapped, a log written on labrarf.com would be a different
store from the one the app sees when opened directly, and could be cleared by a
privacy setting the user never associated with this app. For a tool whose entire
value is a log you accumulate, that is fatal rather than inconvenient.

The fix is the one Estoria already uses: the build output is copied into this
repo and served same-origin. There is no wrapper page at all, since none was
needed.

**The rule, now covering two cases:** a project gets linked directly rather than
wrapped if it ships a manifest (Estoria) *or* if it depends on persistent
storage (Pace). The `*-app.html` iframe pattern is still correct for stateless
apps like DRIFTS and Customer Health Score.

Reader Type (2026-08-22) is the third direct link, under the storage half of
that rule. It keeps two things in `localStorage`: the theme choice, and the
feedback responses a reader leaves when they say whether the result was right.
The second is the whole point of the feature, since those responses are what
would eventually let the genre model be fitted to real data instead of authored
by hand, so having them land in a partitioned third-party store would quietly
lose them. Same-origin, no wrapper, same as Pace.

Poem Type (2026-08-27) is the fourth, for exactly the same reason and with the
same shape: theme plus feedback responses in `localStorage`, no wrapper, served
same-origin from `/poem-type/`.

TTePub (2026-11-26) meets both halves: it ships a manifest and service worker
(installable, offline), and it keeps a whole library of books and scores in
IndexedDB. Served same-origin from `/ttepub/`, no wrapper. Its manifest `id` is
`"/ttepub/"`, its worker is scoped to `/ttepub/`, and its caches and storage
names all start with `ttepub`, so it shares the origin without touching
Estoria's or Twenty Q's.

Quick Elimination (2026-12-23) is the same: it ships a manifest and service
worker, and keeps the names, theme and game in progress in `localStorage`. No
wrapper, served same-origin from `/quick-elimination/`, with its manifest `id`
and worker scoped there and its cache and storage names starting
`quick-elimination`.

3via (2026-12-24) is the same: it installs and works offline, and keeps the game
in progress and the player's own questions in `localStorage`. No wrapper, served
same-origin from `/3via/`.

Mahjong (2026-12-25) installs as an app and keeps the game in progress and the
settings in `localStorage`. No wrapper, served same-origin from `/mahjong/`, with
its manifest `id` scoped there and its storage names starting `mahjong`. It does
not work offline, so its page doesn't say so.

### Android apps (2026-12-22)

`projects.html` has a filter: All projects, Web apps, Android apps. It opens on All
projects, and `#web`, `#android` and `#all` link to a view. The page remembers the
view for the browser tab, and `script.js` sends "Back to projects" links back to it,
so write those links as plain `projects.html`.
Each entry's `data-views` lists the filters it shows under. Estoria and Twenty Q
have a second, Android-only entry (`data-views="android" hidden`) that links to
the Android section of their page, so they are not listed twice under All.
Without JavaScript the filter is hidden and the full list shows.

The apps are shared through internal testing on Google Play, so there is no public link.
Each case study has three phone screenshots and two "Request to test" buttons to
`testers.html?app=<slug>`, in place of "Open app".

- **Write these as product stories.** Lead with the problem, then the choices:
  what was cut, what was traded away, what using it showed. Let each page take
  the shape of its own story. The stack gets one line at the end. Only use
  decisions found in the project's notes, and never invent users or numbers.
- **Estoria and Twenty Q** also have Android versions. Those are an `#android`
  section on the existing page, not a separate page.
- **Screenshots** go in `images/<slug>/` as WebP at 720px wide, inside a
  `.phone-shots` block (three across, a swipeable row on phones). Lossless for
  pixel art. Sample content only.
- **The form** posts to the same Formspree form as the contact form, with the
  app in the subject line. Nothing is automatic after that: Ray adds the email to
  the app's tester list in Play Console and sends the opt-in link. Internal
  testing holds up to 100 testers per app.
- **Source repos are private**, so the case studies do not link to code.
- **To add an app:** copy a case study, add a `.project-list-item` with
  `data-views="all android"` on `projects.html`, and add a checkbox with its `data-slug` in `testers.html`.
- **When an app goes public,** swap its buttons for the Play Store link and
  remove it from the form.

## 6. Formatting and voice conventions (how Ray likes it)

- **No em dashes. Ever.** Hard rule across all copy. Use commas, colons,
  periods, or parentheses.
- **First person and personal.** Case studies open with Ray's own reason for
  building the thing (a real problem he hit) before explaining what it does.
- **Honest, concrete, low-hype.** Describe what it does and how it works. Only
  claim features that are actually shipped. If something is planned but not built,
  do not imply it exists.
- **Section labels** are short uppercase eyebrow text (`.section-label`), e.g.
  "Featured Project", "Work", "Live Demo".
- **Headings.** `h1` is the page/project title. `h2` is a section sub-heading.
  `h3` is either an uppercase mini-label or a project-card/list title depending
  on context (the CSS handles both).
- **Feature lists.** Each `<li>` leads with a bolded lead-in then a sentence:
  `<li><strong>Lead-in.</strong> Explanation sentence.</li>`
- **Tags.** 3 to 4 `span.project-tag` per project (uppercased by CSS). Typical
  mix: a type ("Prototype"), a domain ("Writing Tool", "Nonprofit"), "Web App",
  and a stack tag ("React", "Vanilla JS").
- **Spacing.** `styles.css` gives any `h2` that follows a `p` or `ul` extra top
  margin (`p + h2, ul + h2`), so section sub-headings are not cramped against the
  paragraph above. Do not hand-add margins for this; the rule covers it.
- **Keep blurbs consistent.** A project's one-line description can appear in up to
  three places (index card, projects.html item, case study intro). Keep them in
  agreement when you edit one.

## 7. Playbook: add a new project

1. **Choose a slug** in kebab-case, e.g. `estoria`.
2. **Create `<slug>-app.html`.** Copy any existing `*-app.html`, then change the
   `<title>`, the `iframe src` (the live app's URL), and the `iframe title`. Keep
   `allow="clipboard-write; clipboard-read"` so Copy buttons in the app work when
   embedded (see the embed-page note in section 5).
3. **Create `<slug>.html`.** Copy the most recent case study (`estoria.html` is
   the current reference) and update: `<title>`, `h1`, the `project-meta` tags,
   both "Open app" hrefs to `<slug>-app.html`, the intro story, the `h2`
   sections, and the closing `embed-section` copy.
4. **List it on `projects.html`.** Add a new `.project-list-item` directly below
   Estoria, which always stays first unless Ray says otherwise (see section 5):
   `.project-meta` + `h3` + `p` + `a.project-item-link` to `<slug>.html`.
5. **(Optional) Feature it on `index.html`.** Add an `a.card-link > .card`
   (`h3` + `p`) to the Featured Projects `.grid`. Because the grid is 2-up, drop
   or rotate an existing card rather than letting it overflow. Estoria's card
   always stays, and stays first.
6. **Point its privacy policy at `https://www.labrarf.com/privacy.html`** if
   the project ships as an app with a store listing. That page is the catch-all
   and needs no edit to cover a new app. Only write a per-app policy when the
   app does something the catch-all does not describe, such as connecting a
   cloud account, the way Estoria and Twenty Q do.
7. **Check:** no em dashes, all links resolve, theme toggle still works.
8. **Deploy:** commit and push to `main`.

## 8. Playbook: edit an existing page

- Copy is inline in each HTML file. Shared look is in `styles.css`; shared
  behavior is in `script.js`. A style change in `styles.css` affects every page.
- When changing a project's description, update all the places it appears (see
  the consistency note in section 6).
- Re-check the no-em-dash rule on anything you touch.

## 9. Deploy

```bash
git add <files>
git commit -m "..."
git push origin main
```

GitHub Pages publishes `main` to www.labrarf.com automatically. If a CSS change
does not show, hard refresh (Cmd+Shift+R) or wait for the CDN to flush.

## 10. Project registry (current)

| Slug | Title | Live app URL | Featured on home? |
| --- | --- | --- | --- |
| `estoria` | Estoria | https://www.labrarf.com/estoria/ (same-origin copy; source also live at https://labrarf-rgb.github.io/estoria/) | Yes |
| `ttepub` | TTePub | https://www.labrarf.com/ttepub/ (same-origin copy, the only live URL; source repo `labrarf-rgb/ttepub` is private, so the case study does not link it) | No |
| `quick-elimination` | Quick Elimination | https://www.labrarf.com/quick-elimination/ (same-origin copy, the only live URL; source repo `labrarf-rgb/quick-elimination` is private, so the case study does not link it) | No |
| `3via` | 3via | https://www.labrarf.com/3via/ (same-origin copy, the only live URL; source repo is not linked from the case study) | No |
| `unifycrm` | UnifyCRM | https://unifycrm.vercel.app/ | Yes |
| `drifts-calculator` | DRIFTS Calculator | https://labrarf-rgb.github.io/drifts-calculator/ | No |
| `customer-health-score` | Customer Health Score Dashboard | https://labrarf-rgb.github.io/customer-health-score/ | No |
| `pace-calculator` | Pace | https://www.labrarf.com/pace-calculator/ (same-origin copy, the only live URL; GitHub Pages is not enabled on the source repo) | No |
| `reader-type` | Reader Type | https://www.labrarf.com/reader-type/ (same-origin copy, the only live URL; the source repo `labrarf-rgb/online-quiz` is private) | No |
| `poem-type` | Poem Type | https://www.labrarf.com/poem-type/ (same-origin copy, the only live URL; shares the private `labrarf-rgb/online-quiz` source repo with Reader Type) | No |
| `twentyq` | Twenty Q | https://www.labrarf.com/twentyq/ (same-origin copy, the only live URL; source repo `labrarf-rgb/twentyq`; privacy policy at https://www.labrarf.com/twentyq/privacy.html, also used by the Android app's Play listing) | No |
| `mahjong` | Mahjong | https://www.labrarf.com/mahjong/ (same-origin copy, the only live URL; source repo `labrarf-rgb/mahjong` is private, so the case study does not link it) | No |

Android apps, under the Android apps filter on `projects.html`, none featured:

| Slug | Title |
| --- | --- |
| `flippy-fish` | Flippy Fish |
| `outpacer` | Outpacer |
| `circle-o-fifths` | Circle o' Fifths |
| `music-library-cleaner` | Music Library Cleaner |
| `tdl` | TDL |
| `xword-puzzle` | X-Word Puzzle |
| `reset-nap` | Reset Nap |
| `mystical-8-ball` | Mystical 8 Ball |
| `tic-tac-toe` | Tic Tac Toe |
| `my-memory` | My Memory |
| `garaga` | Garaga |
| `quick-reader` | Quick Reader |
| `flick-stack` | Flick Stack |
| `snake` | Snake |
| `two-dials` | Two Dials |
| `estoria` (`#android`) | Estoria for Android |
| `twentyq` (`#android`) | Twenty Q for Android |

All twelve web projects appear on `projects.html`. Featured on the home page is currently
Estoria and UnifyCRM only. TTePub sits immediately after Estoria, at Ray's
request (2026-11-26), and its registry row follows Estoria's to match. 3via
(2026-12-24) sits directly after TTePub, then Quick Elimination (2026-12-23),
on the page and in the registry. Reader Type and Poem Type sit last as a pair,
in that order, and
Twenty Q sits after them, at Ray's request (2026-11-01). Mahjong follows it as the
last web app, just before the Android apps, also at Ray's request (2026-12-25).
None of the four is featured.

---

## 11. Session Log

Newest entries at the bottom.

### 2026-06-28 - Added Estoria; spacing fix; copy accuracy; this guide

- **Added the Estoria project.** New `estoria.html` (case study) and
  `estoria-app.html` (embed of https://labrarf-rgb.github.io/estoria/). Added a
  featured card on `index.html` and a list item on `projects.html`.
- **Featured grid trimmed.** Dropped DRIFTS Calculator from the home page
  Featured Projects so the 2-up grid is Estoria + UnifyCRM. DRIFTS still lives on
  `projects.html` and keeps its own case study.
- **Estoria intro voice.** Reframed the case study opener around the real origin
  story (keeping track of characters, worlds, timelines, and ideas across a
  complex story and when returning to it after time away). Opens with "I'm also a
  writer". Structure is described via well-known story-structure methods rather
  than naming a specific scene method.
- **Section-heading spacing.** Added `p + h2, ul + h2 { margin-top: 2.75rem }` to
  `styles.css` so section sub-headings that follow body copy or a list are not
  cramped. Applies site wide (DRIFTS, Estoria, Customer Health Score, UnifyCRM).
- **Copy accuracy.** Removed claims that Estoria exports Obsidian-ready markdown
  (not shipped yet). Replaced with the capability that is real today: AI-assisted
  import of an existing draft (run Estoria's prompt through ChatGPT/Claude/Gemini,
  drop the returned file in). Updated in the case study, home card, and projects
  item. The "How it's built" line now says you can save a project to a file.
- **Created this guide** (`SITE-GUIDE.md`) as the context doc for future edits.

### 2026-06-28 - Fix embedded copy button on labrarf.com

- The Copy button in Estoria's Import modal worked locally and when the app was
  opened directly (github.io) but failed on www.labrarf.com. Cause: the app is
  embedded cross-origin, and `navigator.clipboard.writeText` is blocked in a
  cross-origin iframe unless the embed page delegates the permission. Fixed by
  adding `allow="clipboard-write; clipboard-read"` to the iframe in
  `estoria-app.html`. Documented as a convention for all embed pages (sections 5
  and 7). Other embeds (`unifycrm-app`, `drifts-calculator-app`,
  `customer-health-score-app`) still lack it; add the same `allow` if any of
  those apps expose a copy/clipboard action.

### 2026-06-30 - Broaden Estoria audience line

- **Estoria audience.** Changed the "for novelists" framing to "for writers,
  novelists, screenwriters, storytellers, and everyone in between" so the tool
  reads as broader than novel-writing. Updated the same lead sentence in three
  places: the case study (`estoria.html`), the home featured card
  (`index.html`), and the projects list item (`projects.html`).

### 2026-07-02 - Estoria Back up button in the embed (no portfolio change)

- Ray reported that Estoria's new Back up button showed no folder prompt on
  www.labrarf.com/estoria-app.html. Cause: the folder picker (File System
  Access API) is blocked by Chromium inside cross-origin iframes, and unlike
  clipboard there is no `allow` attribute token to delegate it. Decision: keep
  the labrarf.com iframe wrapper (Ray wants his URL shown, not github.io), and
  fix it inside Estoria instead: when embedded, the app hides the folder
  picker and Back up saves a normal file download. No changes to any portfolio
  file; documented the `allow` limitation in section 5.
- Related, when the app is opened directly: Chrome refuses folder picks in
  system-adjacent locations (home folder root, drive roots) with a "contains
  system files" message. Estoria now starts the picker in Documents and shows
  a tip suggesting a normal subfolder like Documents/Estoria Backups.

### 2026-07-02 - Estoria served same-origin; embed gets full backups

- Follow-up to the entry above: download-only backups in the embed were not
  good enough (no folder choice, no 5-file rotation), and Ray wants the
  labrarf.com URL kept. Fix: copy Estoria's build output into this repo under
  `estoria/` (served at www.labrarf.com/estoria/) and point the iframe in
  `estoria-app.html` at `/estoria/`. Same origin, so the folder picker and
  backup rotation now work inside the embed. Verified locally with a static
  server: the iframe is same-origin and the folder icon renders.
- The copy is generated: run `npm run sync:portfolio` in the estoria source
  repo to rebuild and refresh `estoria/`, then commit and push this repo.
  Documented in sections 2, 4, 5, and 10.
- Note: switching the embed origin resets browser-stored app data for
  anyone who used the old embed (localStorage is per origin). Recovery: open
  the old URL, Export the project file, then Open it in the new embed.
- Bonus: the live demo no longer depends on the estoria repo's GitHub Pages,
  so the estoria source repo can be made private without first moving to
  Vercel.

### 2026-07-04 - Estoria Contact link deployed (rebuilt `estoria/`)

- Estoria's File menu gained a **Contact** item (above About) that opens
  `www.labrarf.com/contact` in a new tab; the Android app got the same item.
  This repo only changed because the built copy under `estoria/` was refreshed
  via `npm run sync:portfolio` in the estoria source repo, no hand edits here.
- Deploy verified: after push, `www.labrarf.com/estoria/` served the new bundle
  (`index-Dyg5NZ9h.js`) and the deployed JS contains the `www.labrarf.com/contact`
  URL. The `/contact` standalone page (`contact.html`) is the link target and was
  unchanged.

### 2026-08-05 - Warm palette retune, card hover fix, Estoria manuscript, copy pass

- **Palette retuned, both themes.** Light moved off pure white (`--surface` was
  `#ffffff`) and off the cool-leaning grays. Dark was rebuilt as its own OKLCH
  lightness ladder at hue 75: the old floor `#141412` sat near L 0.17 and read
  as harsh near-black, so it is now `#1e1a14` at L 0.22 with `--surface` a step
  above it. Every token now carries its `oklch()` source as a comment. Side
  effect worth knowing: dark `--text-muted` was `#7a7870` on `#141412`, about
  3.4:1, so it had been failing WCAG AA. It is 6.75:1 now. Every foreground and
  background pair on the site clears 4.5:1 in both themes; the tightest is
  muted text on background in light at 4.69:1.
- **`contact.html` tokens updated to match.** It keeps its own inline copy of
  the palette (see section 5), including `--success` and `--error`, which have
  no equivalent in `styles.css`. It does not inherit palette edits, so it was
  edited by hand alongside `styles.css`.
- **Card hover was inverted.** `.card` sat at `--surface` and hover swapped it
  to `--bg`, which is darker in both themes, so hovering pushed the card back
  instead of lifting it. Hover now goes to `--card-hover` plus `--shadow-lift`.
  Three supporting changes that should not be undone: `overflow: hidden` came
  off `.grid` (it was clipping the shadow at the card edge, and the 2px radius
  it also clipped is imperceptible), the card gained `position: relative` and
  `z-index: 1` on hover so the shadow paints over its neighbour rather than
  under it, and the two duplicate hover rules (`.card:hover` and
  `.card-link:hover .card`, defined 90 lines apart and doing the same thing)
  were merged into one that also fires on `:focus-visible`.
- **Estoria can now write the manuscript in the app.** Source of truth is
  `~/WebAppProjects/Estoria-wa/docs/SPECS.md` (§1 and the manuscript rows in
  §4). Every chapter has two faces, the story map and the manuscript, with the
  chapter's beats in a left rail as a guide that deliberately does not divide
  the prose. Added a "Writing inside the map" section plus three bullets
  (write in place, read the whole book through the timeline, prose export) to
  `estoria.html`, and updated the blurb on `index.html` and `projects.html`.
- **Two Estoria claims corrected while in there.** The Draft versions bullet
  said a version holds "an alternate title or summary"; a version actually
  forks the whole board, prose included. And Obsidian-ready markdown export is
  now real, reversing the 2026-06-28 entry above that removed the claim for
  being unshipped.
- **Copy pass against the be-more-human rules.** Cut five false-contrast
  constructions ("isn't X, it's Y", "not just", "It's not a questionnaire"),
  halved the count of filler "actually" from eight to four, dropped
  "The core insight:" and "But if you stop and think about it" from DRIFTS,
  and replaced two "Features a ..." card openers on `projects.html`. Kept two
  X-not-Y constructions on purpose: "gut feel as a hypothesis, not a
  conclusion" defines a stance in one line, and DRIFTS' "measures time lost
  ..., not payroll" is a correctness note about what the model counts.
- **Convention note.** The bolded lead-ins on feature lists (section 6) look
  like the inline bold that be-more-human bans. They are list labels, not
  mid-sentence emphasis, so they stay. If that ever changes it is a design
  system decision, not a copy edit.
- Fixed an em dash in this file's own 2026-07-04 entry. The house rule at the
  top applies to this file too.

### 2026-08-06 - Estoria links direct; the iframe wrapper made it uninstallable

- **`estoria.html`'s two demo buttons now point at `/estoria/`,** not
  `estoria-app.html`. Estoria shipped a web app manifest and a service worker
  today, so Chrome can give it its own window, its own icon and offline
  loading. None of that was reachable through the wrapper:
  `beforeinstallprompt` only fires for the top-level page, and the browser's
  own install menu would have targeted `estoria-app.html`, which carries no
  manifest, handing the user a plain shortcut instead of the app. Symptom Ray
  hit: the Install button appeared on localhost but the live site showed manual
  instructions.
- **The wrapper was buying nothing.** Same origin, the thing that makes the
  File System Access folder picker work in Estoria's Back up, comes from
  serving `/estoria/` out of this repo (see section 5, "Cross-origin embeds").
  The iframe only supplied a URL on this site.
- **`estoria-app.html` is left in place** for any bookmark or old link, and
  Estoria detects being framed and offers to reopen itself in a tab. It is no
  longer linked from anywhere.
- **New rule, recorded in section 5:** any future project that ships a manifest
  must be linked directly rather than wrapped. This is the first project where
  the two-page pattern actively broke a feature.

### 2026-08-21 - Added Pace; linked direct rather than embedded

- **Added the Pace project.** New `pace-calculator.html` (case study) and a new
  list item at the top of `projects.html`. Not featured on the home page, so the
  2-up grid stays Estoria + UnifyCRM and nothing was demoted. Source repo is
  `labrarf-rgb/pace-calculator` (public).
- **No `pace-calculator-app.html` was created.** Pace stores every project and
  its daily log in `localStorage`, which browsers treat as third-party inside a
  cross-origin iframe: Chrome partitions it per top-level site and Safari blocks
  it. The wrapper would have split the user's log across two origins. The build
  output is copied into this repo under `pace-calculator/` and served
  same-origin instead, the same fix Estoria uses. Recorded as a general rule in
  section 5.
- **Deploy is scripted.** `npm run deploy` in the pace-calculator repo refuses a
  dirty tree, builds with the commit SHA stamped into `dist/version.json`,
  rsyncs into `pace-calculator/` here, commits, pushes, then polls
  `/pace-calculator/version.json` until prod reports that SHA. Modelled on
  Estoria's `scripts/deploy.sh`. Do not hand-edit `pace-calculator/`.
- **Base path note.** The repo, the folder here, and the Vite `base` are all
  `pace-calculator`, so the one build is portable: it works at
  `www.labrarf.com/pace-calculator/` today, and would work unchanged at
  `labrarf-rgb.github.io/pace-calculator/` if Pages is ever enabled on the source
  repo. It is not enabled now, and does not need to be, because the live app is
  served from here.
- Verified locally against a static server before pushing: the case study, the
  projects list, `/pace-calculator/`, and `/pace-calculator/version.json` all
  resolve, and logging a day in the built app persists to `localStorage` and
  moves the projected date.

### 2026-08-22 - Added Reader Type; linked direct; pinned last and not featured

- **Added the Reader Type project.** New `reader-type.html` (case study) and a
  same-origin copy of the app under `reader-type/`, served at
  `www.labrarf.com/reader-type/`. A book quiz that profiles the reader across
  ten dimensions from twenty four agree-scale statements and matches that
  against sixteen genres.
- **Placement was specified, not inferred.** Ray asked for it **last** in the
  `projects.html` list rather than first, and **not** in the home page featured
  grid. So the 2-up grid stays Estoria + UnifyCRM, untouched, and nothing was
  demoted. Recorded in section 5 that the bottom of the list is now a pinned
  slot, so future projects go below Estoria rather than at the very end.
- **No `reader-type-app.html` was created,** under the storage half of the
  direct-link rule. The app keeps the reader's theme and, more importantly,
  their feedback responses in `localStorage`. Those responses are the mechanism
  by which the genre model could eventually be fitted to real data rather than
  hand-authored, so losing them to a partitioned third-party store would defeat
  the feature. Same fix as Pace.
- **No build step.** Unlike Estoria and Pace, Reader Type is plain HTML, CSS,
  and JS, so `reader-type/` is a straight copy of four files rather than build
  output. Refresh it by copying `index.html`, `app.js`, `data.js`, and
  `styles.css` from the source repo.
- **Source repo is private** (`labrarf-rgb/online-quiz`, named `reader-type` at
  the time of this entry), which is fine because
  the live copy is served from here. GitHub Pages is not enabled on it and does
  not need to be.
- Verified before pushing: both link directions resolve, the case study loads
  the shared `styles.css` and `script.js`, the app's asset paths are relative
  so they work under the `/reader-type/` subpath, the featured grid is
  unchanged, and no em dashes in any touched file.
- **Copy correction: do not invent Ray's personal history.** The first draft
  opened with "I read a lot, and I am bad at picking the next book", which is
  not true of Ray and was never his to claim. Section 6 says case studies open
  with Ray's own reason for building the thing, and that only works when the
  reason is known. Where it is not, the page opens with what the project is and
  stays descriptive, which is what `reader-type.html` does now: no first person
  anywhere on it. Never manufacture a motivation, a habit, or an anecdote to
  satisfy the house voice.
- **Case study rewritten same day.** The first draft was organised around how
  the thing got built (what broke, what I found, what I corrected) and read as
  a development diary rather than a case study. Rewritten around what it is,
  who it is for, and how it works: what the ten dimensions measure, why hope is
  its own axis, how matching and calibration work, how books get ordered per
  reader. The build history is gone except where it explains a property the
  reader can see. Worth remembering as a convention: the case studies describe
  the product and the reasoning behind its design, not the sequence of
  problems hit while making it.

### 2026-08-23 - Reader Type adopts the site's design tokens

- **The app was styled as its own thing** and it showed on click-through from
  the case study: a different palette (the warmer Estoria cream rather than this
  site's), Spectral and Hanken Grotesk rather than Raleway and Nunito, a 4px
  radius against this site's 2px, and its own `readertype-theme` storage key so
  the site's dark choice did not carry into it.
- **Now uses this site's tokens** in its own stylesheet, including the `theme`
  key, with a one-time migration for anyone who had set the old one. Contrast
  re-checked: every text and surface pair clears 4.5:1 in both themes, worst
  case 4.69 light and 4.89 dark.
- **Caveat worth remembering:** `reader-type/styles.css` is a copy, so it does
  not inherit changes to this site's `styles.css`. Same situation as
  `contact.html`. If the palette moves, move it in both places.
- **Also fixed a grid hole.** Three books were laid out in two columns, so the
  third sat alone beside an empty cell that read as a missing card. Three
  columns now fill the row exactly.

### 2026-08-27 - Added Poem Type

- **Added the Poem Type project.** New `poem-type.html` (case study) and
  `poem-type/` (same-origin copy of the app). Fourth project to be linked
  directly rather than wrapped in an `*-app.html` iframe, under the storage
  half of the rule in section 5: it keeps the theme choice and the reader's
  feedback responses in `localStorage`, and the responses are the whole point
  of that feature, so a partitioned third-party store would lose them.
- **Placed last on `projects.html`, after Reader Type**, at Ray's request. The
  reserved bottom slot now holds both quizzes as a pair rather than Reader Type
  alone. Section 5 updated to say so.
- **Not featured on the home page**, at Ray's request. `index.html` is
  untouched by this change and the featured grid stays at Estoria and UnifyCRM.
- **Case study modelled on `reader-type.html`**, at Ray's request, so the two
  quizzes read as siblings: same element order, same tag shape (`Prototype`,
  `Poetry`, `Web App`, `Vanilla JS`), same closing caveat structure.
- **Source repo shape changed.** The private `labrarf-rgb/online-quiz` repo now
  holds two apps, `reader-type/` and `poem-type/`, rather than one at its root.
  Both folders here are copied from their matching folder there.
- **Known, pre-existing, not fixed here:** `script.js` line 25 assumes
  `#contact-form` exists, so every case study page throws a TypeError in the
  console. Nothing runs after it in that file, so the theme toggle (registered
  earlier) still works and the pages are unaffected. It predates this change
  and is logged rather than fixed, to keep this commit to one project.

### 2026-08-27 - Source repo renamed

- **`labrarf-rgb/reader-type` is now `labrarf-rgb/online-quiz`.** It holds two
  apps (`reader-type/` and `poem-type/`), so naming it after one of them was
  misleading. GitHub redirects the old URL and nothing on this site references
  the repo by name in code, so this is a documentation change only. References
  in section 4, section 10 and the log entries above were updated.

### 2026-08-27 - Guard `script.js` against missing elements

- **Fixed the `#contact-form` TypeError** logged as known and unfixed in the
  Poem Type entry above. `script.js` called `addEventListener` on the result of
  `getElementById('contact-form')` without checking it, and that element exists
  only on `index.html`. Every other page loading the file (`projects.html` and
  all seven case studies) threw "Cannot read properties of null" in the console
  on load.
- **It was harmless only by luck of ordering.** The contact form block was the
  last thing in the `DOMContentLoaded` handler, so the theme toggle registered
  above it still ran. Anything appended to the file would have been dead code on
  those pages.
- **Guarded the theme toggle the same way**, for symmetry and for the same
  reason. `#theme-toggle` is on every page that loads `script.js` today, but the
  four `*-app.html` embed pages have no header at all, so a future page without
  one is plausible. The `aria-label` write inside the saved-preference branch is
  guarded too, since it also touches the button.
- **Verified in a local server.** Console is clean on `index.html`,
  `projects.html`, `reader-type.html`, `poem-type.html` and `estoria.html`. The
  theme toggle still flips `data-theme` and writes `localStorage` on a case
  study page, and the contact form on `index.html` still intercepts its own
  submit.
- **No HTML or CSS changed.** This is `script.js` and this guide only.

### 2026-11-01 - Added Twenty Q; linked direct; placed last at Ray's request

- **New project: Twenty Q** (`twentyq.html`), a twenty questions game styled
  like a 90s electronic toy. Source repo `labrarf-rgb/twentyq`, built output
  served same-origin from `twentyq/` by `npm run deploy` in that repo, which
  works exactly like Estoria's script (clean tree, lock, settle wait, kept
  assets, live SHA poll).
- **Linked direct, no `twentyq-app.html` wrapper.** It meets both halves of the
  rule in section 5: it ships a manifest, and it keeps game stats and settings
  in `localStorage`, which an iframe on another origin would partition. Both
  "Open app" buttons on the case study point to `/twentyq/`.
- **`projects.html`: added as the last `.project-list-item`, after Poem Type,**
  at Ray's explicit request, instead of the usual top slot. Not featured on
  `index.html`. The registry table and its closing note above were updated to
  match.
- **`twentyq/privacy.html` is a live URL other things depend on.** The Android
  app's Google Play privacy policy points at
  https://www.labrarf.com/twentyq/privacy.html, so do not move or rename it.
  The deploy script mirrors `dist/` into `twentyq/`, so the page lives in the
  app repo's `public/` folder, not here.
- **Copy** claims only what is built: offline, 994 things and 168 questions, the
  self-play check (with its limit stated), and "Android app coming to Google
  Play", since it is not published yet.


### 2026-11-01 - Twenty Q: clearer blurb, bigger knowledge base

- **projects.html blurb rewritten** (`37f918d`). The old opener, "A twenty questions
  game on a handheld toy", didn't read well, and it called the answer buttons
  "questions". It now leads with what you do, says it plays like a 90s electronic
  toy, and no longer hard-codes the thing count, so it won't go stale.
- **Case study numbers updated** for the knowledge base growing from 212 to 994
  things and from 128 to 168 questions. The self-play results are now 98.6% within
  twenty questions with truthful answers, and 92.7% within twenty five with 10%
  noise.

### 2026-11-07 · Twenty Q case study rewritten for product, not tech
- At Ray's request, `twentyq.html` now tells the product story: what the game is and is not, the "buttons never change" rule, the counting rule, the feel fixes from playtesting, and why it's fun to try. The engine, knowledge-base and benchmark sections are gone, and so are the numbers, so it won't go stale as the knowledge base grows.
- The stack tag `React` became `Product`. The two lines that had stopped being true since the v9 web deploy ("keeps almost nothing" and "does not learn") went with the technical sections. The new learning features are deliberately not described.

### 2026-11-16 - Added a catch-all privacy policy

- **New `privacy.html` at the root**, served at `/privacy`. It is the default
  policy for current and future Android apps and web apps that do not ship a
  policy of their own, and it is the URL to paste into a Google Play listing
  when an app has nothing more specific.
- **Standalone on purpose.** Inline CSS, system fonts, no `styles.css` and no
  `script.js`, the same reasoning as `contact.html`: a Play policy link often
  opens in a WebView or a bare tab and should not depend on site chrome or a
  font service. It follows the per-app pages' shape (eyebrow, h1, updated date,
  summary card, sections) and respects `prefers-color-scheme`.
- **Names no app on purpose.** It is a catch-all: a new project points at
  `/privacy.html` without this page needing an edit.
- **It permits analytics, by Ray's instruction.** It does not promise that
  nothing is ever collected, which would stop being true the first time an app
  ships Firebase or Google Analytics. It splits the two cases: your *content*
  stays on your device, full stop, while usage and diagnostic data "may" be
  collected, with the usual categories spelled out (version, device, OS,
  coarse region from IP, usage events, crash logs, a random install id or
  cookie). So turning analytics on in a future app needs no edit here. Keep
  that "may" phrasing if you revise the page.
- **It names no analytics provider**, by Ray's instruction: the tool is not
  chosen yet, and naming one would date the page. It says only that a provider
  may act on Ray's behalf and that an app using one will identify it, in the
  app or in its own policy. Do not add a vendor name here; put it in that
  app's own notice. The one named service that stays is Google Play, whose
  aggregate install and crash stats arrive automatically, chosen or not.
- **The two existing per-app policies are untouched.** `estoria/privacy.html`
  and `twentyq/privacy.html` stay as they are, because their store listings
  already link those exact URLs. This page is for everything else.
- **Names Ray, and carries no postal address.** The controller line is "made
  by Ray Labra, an independent developer working alone, and published under the
  name labrarf". We tried labrarf alone first; Ray put the name back, since the
  rest of the site already carries it and GDPR wants an identifiable
  controller. The rule that matters is the other half: no postal address in
  this file, ever. If Play ever forces an address onto the listing, use a PO
  box or a mail service, not a home address.
- **Also carries the standard legal furniture:** a controller line, a
  consent sentence for non-essential cookies, retention, access and deletion
  rights with GDPR and CCPA named, a children-under-13 clause, and a changes
  clause. Deletion and rights requests go to `info@labrarf.com`, so that inbox
  has to be read.
- **Covers what is actually true today:** GitHub Pages hosting, Google Fonts
  (`styles.css` and the same-origin app copies load Raleway and Nunito from it),
  Google Play distribution and Android device backup, and Formspree for the
  contact form. A grep of the root site found no analytics or tracking script
  as of this entry, which is what lets the page describe analytics as a
  possibility rather than a fact.
- Not linked from the nav. Add a footer link later if the site ever gets one.

### 2026-11-26 - Added TTePub; linked direct; first case study with screenshots

- **New project: TTePub** (`ttepub.html`), typing practice on your own EPUBs,
  with speed, accuracy and scores per chapter and per book. Built output served
  same-origin from `ttepub/` by `npm run deploy` in the `labrarf-rgb/ttepub`
  repo (private, so not linked). Linked direct, no `ttepub-app.html` wrapper:
  it ships a manifest and keeps its library in IndexedDB (section 5).
- **Placed immediately after Estoria** on `projects.html`, at Ray's request
  (the registry row follows Estoria's too). Not featured on the home page.
- **First case study with screenshots.** Four WebP images in `images/ttepub/`,
  taken from the live app with only the public domain sample (The Masque of the
  Red Death) or an empty library: first run (light), typing (light), typing
  (dark), and the library under the Sunny day scene. They sit in
  `figure.case-shot`, a new block in `styles.css` (hairline border, 2px radius,
  muted caption). Nothing else on the site uses it, so no other page changed.

### 2026-12-22 - Added the Android apps and a tester request form

- **Six new case studies** (Flippy Fish, Outpacer, Circle o' Fifths, Music
  Library Cleaner, TDL, X-Word Puzzle), and an Android section on the Estoria and
  Twenty Q pages. See section 5, "Android apps".
- **New `testers.html`**, one form for every app.
- **`privacy.html`** now says a tester request also puts the email address on
  that app's Google Play tester list. It still names no app.
- **`styles.css`** gained `.phone-shots`, `.shot-note`, `.text-link`,
  `.embed-section-tight`, and form styles for `select`, hints and status text.
- **Projects page** gained the All projects / Web apps / Android apps filter.
- **Case studies rewritten** around product decisions instead of how the apps
  were built.

### 2026-12-23 - Nine more Android apps

- **New case studies:** Reset Nap, Mystical 8 Ball, Tic Tac Toe, My Memory,
  Garaga, Quick Reader, Flick Stack, Snake and Two Dials. All added to the tester
  form.
- **Projects page** now opens on All projects.

### 2026-12-23 - Added Quick Elimination; linked direct

- **New project: Quick Elimination** (`quick-elimination.html`), a party card
  game Ray invented, for 2 to 10 players on one device. Built output served
  same-origin from `quick-elimination/` by `npm run deploy` in the app's repo.
  Linked direct, no `-app.html` wrapper (section 5).
- **Placed directly after TTePub** on `projects.html`, under All and Web apps.
  Not featured on the home page.
- **Screenshots** in `images/quick-elimination/`, with made-up names: two at
  1600px (a turn and a knockout) in `figure.case-shot`, and the three themes at
  720px in `.phone-shots`.

### 2026-12-24 - Added 3via; linked direct

- **New project: 3via** (`3via.html`), a party trivia game for one shared screen,
  2 to 10 players. It links straight to `/3via/`, no `-app.html` wrapper
  (section 5). The app is published from its own repo, not by hand here.
- **Placed after TTePub and before Quick Elimination** on `projects.html`, under
  All and Web apps. Not featured on the home page.
- **Screenshots** in `images/3via/`, eight at 1600px in `figure.case-shot`, with
  made-up names.

### 2026-12-25 - Added Mahjong; linked direct

- **New project: Mahjong** (`mahjong.html`), four-player mahjong against three
  bots. It links straight to `/mahjong/`, no `-app.html` wrapper (section 5).
  The app is published from its own repo, not by hand here.
- **Placed after Twenty Q** on `projects.html`, the last web app before the
  Android apps, at Ray's request (it launched directly after Estoria and moved the
  same day). Under All and Web apps. Not featured on the home page.
- **Screenshots** in `images/mahjong/`, fifteen at 720px in `.phone-shots`, all
  from the live game.
- **Riichi added** once it was live: its own section with three screenshots from
  one hand, and "Coming next" trimmed to American.
- **American added** on 2026-12-26, once it was live: its own section with three
  screenshots, "Coming next" removed, and its name in the "Choose your rules" line.
  That was the last planned ruleset.
- **Address:** `/mahjong/` is the game. `/mahjong` without the slash opens the
  case study, the same as `/3via`.

### 2026-12-27 - Quick Elimination: music

- The app now has background music, four tracks per theme. Added a "Music to
  match" section to `quick-elimination.html` and mentioned it in the
  `projects.html` entry. Screenshots predate the music button.

### 2026-12-27 - Quick Elimination: sound effects

- The app now has sound effects, in each theme's own style. Added a "Hearing the
  card" section to `quick-elimination.html`, after "Music to match", and
  mentioned them in the `projects.html` entry.

### 2026-12-27 - Estoria case study brought up to v5

- **New sections** in `estoria.html`: "Not everything is a novel" (single pieces,
  anthologies, short story templates), "From first draft to done" (Pace, page
  counts, Proofread) and "Your story, in your own Drive" (sync). New bullets for
  character relationships and background scenes.
- **Corrected:** "no backend" and "cloud sync could be added later" (Drive sync is
  live, with a small sign-in helper), the scene labels Estoria has dropped, and the
  "Prototype" tag, here and on `projects.html`. The `index.html` and
  `projects.html` blurbs match.
- **The last section is now "Try Estoria on the web"** with an "Open web app"
  button, at Ray's request. It follows the Android section, so "Try it yourself"
  read as if it meant the phone app.
- **First web screenshots** for Estoria: `images/estoria/web-*.webp`, 1600 x 1000,
  taken from the built-in sample story with made-up prose and relationships.
- Not claimed on the page: Proofread marks on the phone (they are web only).
