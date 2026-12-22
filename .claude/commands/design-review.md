---
description: Review a page or section against DESIGN.md using real screenshots (no code changes)
argument-hint: "[route or section, default: home page]"
---

Review: $ARGUMENTS

If that is empty, review the home page (`/`).

1. Make sure the dev server is running (`npm run dev`, in the background).
2. Use the `visual-reviewer` subagent with the route, the section if one was named, the approved
   direction if there is one, and the dev server URL.
3. Check its main findings against the screenshots yourself and drop any that don't hold up.
4. Give Ian the verdict and the findings in order of importance, and ask which to fix. Don't edit anything.
