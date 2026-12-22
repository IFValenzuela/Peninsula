---
description: Research a page or section and get 2-3 directions to choose from (no code changes)
argument-hint: "<page or section> [what you want from it]"
---

Prepare design directions for: $ARGUMENTS

If that is empty, ask Ian which page or section to work on, then continue.

1. Make sure the dev server is running (`npm run dev`, in the background).
2. Use the `design-researcher` subagent. Pass on the target, everything Ian has said about it, and
   the dev server URL.
3. Check that the directions really differ and that none breaks `DESIGN.md`. Send it back once if not.
4. Ask Ian the questions that matter, and show the 2-3 directions with your recommendation.
5. Stop and wait for his choice. Don't edit anything in `src/`.
