# جذر — Jidhr

An Arabic-first mathematics platform for Egyptian secondary students (ثانوية عامة), with a full English version. Built with Next.js App Router as a static export and deployed to GitHub Pages.

**Live:** https://rosie-builds.github.io/jidhr/ · **English:** https://rosie-builds.github.io/jidhr/en/

## What it does

Jidhr is built around one order of teaching: an exam-style question first, the rule that answers it second, and practice that marks itself third.

- **A real curriculum, not a landing page.** 9 chapters across the three secondary grades and both branches (علمي / أدبي), split into units and lessons with durations and free previews: sets and functions, directed angles and trigonometry, similarity and the circle, sequences and the binomial theorem, limits and differentiation, statistics and probability, integration, complex numbers and polynomials, conditional probability and correlation.
- **Practice that actually marks.** 36 questions with instant right/wrong marking, a running score, a per-question status strip, and a written solution revealed under every question once it is answered.
- **Step-by-step solutions.** Every lesson opens a worked example whose steps are revealed one at a time, so the student reasons along instead of reading the answer.
- **A formula sheet per chapter**, filterable by topic.
- **Progress saved in `localStorage`**: finished lessons and best practice scores survive a reload and drive the progress bars on chapter pages.
- **Bilingual and RTL-correct.** `/<lang>/` routes with `lang` and `dir` set before first paint, logical CSS properties throughout, Arabic and Latin typefaces self-hosted.
- **PWA**: web manifest, generated icons, service worker with an offline page.
- **Motion** with framer-motion (reveals, staggered cards, hero parallax), all gated on `prefers-reduced-motion`; content is server-rendered visible, so it never depends on JS to appear.

Pages: home, grades and branches catalogue, chapter pages, lesson pages, practice/exam, pricing (monthly/term toggle), about, contact, a signup dialog that returns a demo reference, 404 and offline.

## Screenshots

All captured from the live URL at 1440×900 and 390×844, Arabic (RTL) and English (LTR).

### Home, Arabic, desktop

![Arabic home page, desktop](screenshots/01-ar-home-desktop.jpg)

Hero with the graph-paper field, the chapter/lesson/question counts, and the solved-example promise.

### Home, English, desktop

![English home page, desktop](screenshots/02-en-home-desktop.jpg)

The same layout in English: full LTR mirroring, Latin display type, no string left in Arabic.

### Home, Arabic, mobile

![Arabic home page at 390px](screenshots/03-ar-home-mobile.jpg)

390px: single column, no horizontal overflow, the language switch and signup stay in the header.

### Chapter page

![Chapter page with units, lessons and the formula sheet](screenshots/04-ar-chapter-desktop.jpg)

Units → lessons with durations and free-preview badges, progress from `localStorage`, and the chapter's formula sheet beside them.

### Lesson, steps revealed

![Lesson page with a worked example revealed step by step](screenshots/05-ar-lesson-steps.jpg)

A worked example revealed one step at a time, then "mark lesson complete".

### Practice, answered and marked

![Practice page with a question marked and its solution shown](screenshots/06-ar-practice-answered.jpg)

Answer, instant verdict, written solution, running score and the question status strip.

### Pricing, term toggle

![Pricing page with the term toggle selected](screenshots/07-ar-pricing-term.jpg)

Monthly ⇄ term toggle; the term price carries the 20% discount.

### Grades catalogue, mobile

![Grades and branches catalogue at 390px](screenshots/08-ar-grades-mobile.jpg)

The three grades and both branches at 390px.

## Stack

Next.js 16 (App Router, `output: 'export'`), React 19, framer-motion, hand-written CSS with design tokens, Alexandria and Space Grotesk self-hosted from `public/fonts`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000/jidhr/ar
npm run build    # static export into out/
```

The site is served under the `/jidhr` base path, so a static preview needs that prefix:

```bash
mkdir -p /tmp/serve && ln -s "$PWD/out" /tmp/serve/jidhr
cd /tmp/serve && python3 -m http.server 8099
# http://localhost:8099/jidhr/ar/
```

## Deploy

`npm run build`, add `out/.nojekyll`, then publish the contents of `out/` to the `gh-pages` branch. GitHub Pages serves it at `https://rosie-builds.github.io/jidhr/`.

## Demo notice

This is a presentation build. The teachers, testimonials, results and figures are sample data and represent no real student, teacher or institution. The signup and contact forms generate a reference number in the browser and send nothing. Nothing here is an accredited educational institution.
