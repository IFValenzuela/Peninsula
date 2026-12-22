---
description: Build one section in the direction you approved, with a screenshot check and review
argument-hint: "<section> <approved direction>"
---

Build: $ARGUMENTS

1. Confirm that Ian has chosen a direction for this section, here or earlier in the conversation.
   If not, don't build: offer `/design-research` for it.
2. If several sections are named, build only the first and list the rest as next.
3. Make sure you're on a branch other than `main` and the dev server is running.
4. Use the `design-builder` subagent. Give it the section, the full text of the approved direction,
   Ian's answers and the dev server URL. It can't see this conversation.
5. Use the `visual-reviewer` subagent on the result. Send clear problems back to the builder once;
   bring matters of taste to Ian.
6. Open the final desktop and mobile screenshots yourself before reporting.
7. Show Ian the screenshots, what changed and anything unresolved. Then stop for feedback. Commit
   when he approves, and wait for his go-ahead before the next section.
