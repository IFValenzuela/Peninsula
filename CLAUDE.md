# Península OC

Marketing site for an orthopedic and sports medicine clinic in Mexicali. All site copy is in Spanish (informal "tú"). The owner is Ian: reply in the language Ian writes in.

**Read `DESIGN.md` before any visual work.**

## How we work

1. **Plan first.** Look at the current page and `references/`, then write a short plan: goal, sections affected, files touched. No code yet.
2. **Ask Ian.** Ask what you can't learn from the repo, at most 4 questions at a time. Don't guess about facts, photos or taste.
3. **Show 2-3 directions.** They must differ in composition, not just color. For each: the idea, a layout sketch, type and color, which photo carries it, and the risk. Recommend one. **Wait for Ian to pick before writing code.**
4. **Build one section at a time.** Finish it, check it, show Ian, and get an OK before starting the next.
5. **Screenshot-check every change.** Take desktop and mobile shots, open the images and look at them. Fix what's wrong, then shoot again. Never call visual work done without having looked at it.

Small fixes Ian has fully specified (a typo, a phone number, "make this 8px smaller") skip steps 2-3. Step 5 always applies.

Subagents can't talk to Ian. Questions, directions and approvals happen in the main conversation.

## Commands

- `npm install`, then `npm run dev`: site at http://localhost:5173
- `npm run build`: must pass before a section is called done
- `npx eslint src`: lints the site. `npm run lint` also scans the installed skills and fails on their code; ignore that.
- `node scripts/shot.cjs /`: screenshots to `.screenshots/` (dev server must be running)
  - several routes: `node scripts/shot.cjs / /equipo`
  - one section: `node scripts/shot.cjs / --section "#triage"`
  - with animation on: add `--motion` (the default is reduced motion, so check animated work both ways)

Installed design skills (`impeccable`, `ui-ux-pro-max`, and others) are optional help. Where one disagrees with this file or `DESIGN.md`, these files win.

## Code

- React 19, Vite, Tailwind 4, React Router. Plain JSX, no TypeScript.
- `src/index.css`: color and font tokens, type classes (`t-section`, `t-lead`), `btn`, `link-line`, `field`. Reuse these and change tokens here, not inline.
- `src/hooks/useReveal.js`: the only scroll-reveal recipe.
- `src/data/doctors.js`: doctor facts. `src/pages/`: routes. `src/components/`: sections.
- `src/components/Hero.jsx` has deliberate fixes for mobile address bars and the "curtain" scroll. Read its comments before editing.
- Ask before adding a dependency.

## Facts and patients

- Never invent credentials, numbers, testimonials, certifications or medical claims. If something is missing, ask Ian.
- Never present a generated or stock person as a real doctor or patient.
- Keep phone, WhatsApp, address and hours the same everywhere they appear.

## Git

Work on a branch, never directly on `main`. One commit per approved section. Don't merge or open a pull request unless Ian asks.
