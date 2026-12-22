# Península OC: project rules

Marketing site for Península OC, an orthopedic and sports medicine clinic in Mexicali.
The owner is Ian. Talk to Ian in the language he writes in; all site copy is Spanish (es-MX, "tú").

**Read `DESIGN.md` before any visual work.** It is the style brief and includes the banned list.

## How we work

These rules cover anything that changes how the site looks or reads. Small fixes Ian has spelled
out exactly (a typo, a phone number, a broken link) can go straight to the edit and the
screenshot check.

1. **Plan first.** Read the relevant code, `DESIGN.md` and `references/`, and look at the current
   page in a screenshot. Don't edit anything in `src/` yet.
2. **Ask Ian.** Ask up to four questions whose answers would change the design: goal of the
   section, what he dislikes today, which references he likes, what photos or facts exist.
   Don't ask what the repo already answers.
3. **Show 2-3 directions.** They must differ in composition, not just color or font. For each:
   a name, the idea in a sentence or two, a rough layout sketch for desktop and mobile, the
   reference it draws on, and its main risk. Recommend one and say why.
4. **Wait for Ian to choose.** No site code until he picks a direction. "Looks good" about one
   section does not approve the next.
5. **Build one section at a time.** Finish a section, check it, show it, then stop for feedback
   before starting the next. Leave other sections alone.
6. **Screenshot-check every change.** Capture desktop and mobile, open the images and actually
   look at them, fix what is wrong, and capture again. Never call visual work done from code alone.

Commands that run this process: `/design-research`, `/design-build`, `/design-review`.
Subagents cannot talk to Ian, so the main session asks the questions and presents the directions.

## Commands

```bash
npm install
npm run dev            # http://localhost:5173
npm run build
npx eslint src         # `npm run lint` also scans vendored skills and reports errors that aren't ours

# With the dev server running: writes PNGs to .screenshots/ (gitignored)
node .claude/scripts/shoot.mjs /                      # desktop + mobile, whole page in steps
node .claude/scripts/shoot.mjs / --at "#triage"       # one section only
```

The script needs Playwright. Cloud sessions have it; on a new computer run
`npm install -g playwright && npx playwright install chromium` once.

Don't use a full-page capture on the home page: the pinned hero comes out blank and scroll reveals
may not have fired. The script scrolls and captures screen by screen instead.

## Code map

- React 19, Vite 7, Tailwind 4, React Router 7. JavaScript, no TypeScript, no test suite.
- `src/index.css`: design tokens (`@theme`), type roles (`.t-section`, `.t-lead`...), buttons, links, fields.
- `src/pages/`: one file per route. `src/components/`: shared sections, header, footer.
- `src/data/doctors.js`: doctor profiles and credentials. Testimonials live in `src/components/Testimonials.jsx`.
- `src/hooks/useReveal.js`: the only scroll-reveal recipe. Reuse it.
- `src/components/Hero.jsx` + `.curtain` in `index.css`: hero pinned while the page slides over it.
  Sections after it need a solid background.
- `design-dna.json`: detailed record of the current design and its reasoning.
- `Logo.png` has light lettering (for dark surfaces); `LogoWhite.png` has dark lettering (for white).

## Code rules

- Use existing tokens and classes. A new color, font or radius needs Ian's approval, then goes in
  `@theme`, never as a one-off hex in a component.
- No new dependencies without asking.
- Photos: AVIF or WebP, several widths, explicit alt text in Spanish. Originals go in `source-images/`.
- Respect `prefers-reduced-motion`, visible focus, 44px touch targets and WCAG AA contrast.

## Content rules

This is a medical site. Don't invent or embellish doctors, credentials, statistics, testimonials,
technology or outcomes. If a design needs a fact that isn't in the repo, ask Ian. Existing copy is
not proof that a claim is true; flag anything that looks inconsistent.

## When guidance conflicts

Ian's latest instruction > this file > `DESIGN.md` > `src/index.css` (exact token values) >
`design-dna.json` > skills in `.claude/skills/`. The skills are useful for craft, but their house
styles and workflows don't override this project's.

## Git

Work on a branch, never directly on `main`. Commit one section per commit. Open a pull request only
when Ian asks. This repo is public: no private patient, staff or business information in any file.
