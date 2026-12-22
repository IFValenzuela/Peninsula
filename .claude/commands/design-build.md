---
description: Build one section from the approved direction, with screenshot checks
argument-hint: <section to build>
---

Build this section: $ARGUMENTS

1. Find the approved direction in this conversation or under "Decisions" in `DESIGN.md`. If there isn't one, don't write code: offer to run `/design-research` first.
2. If no section was given, propose the next unbuilt one. Build only one.
3. Tell Ian in two or three lines what will change and in which files.
4. Give the `design-builder` agent the full approved direction, the section and its files.
5. Open the desktop and mobile screenshots yourself, then have the `design-reviewer` agent review the section.
6. Send "Must fix" items back to the builder, for two rounds at most. Then show Ian whatever is left.
7. Show Ian the screenshots, what changed and any open issues. Wait for Ian's OK before committing or starting the next section.
