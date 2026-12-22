# Península OC design brief

Which file decides what:

- **This file** decides taste: what the site should feel like and what is banned.
- **`src/index.css`** holds the actual color, font and size values.
- **`design-dna.json`** is a detailed record of the current design, not a rule for new work.

## Feel

Premium, professional, calm. A patient in pain should think "these people are serious, and they will look after me". Closer to an architecture monograph or a private hospital than a startup landing page.

Premium here comes from real photography, confident type, precise spacing and restraint. It does not come from effects.

## Layout

- **Heroes are full-bleed.** Photography runs edge to edge, with no frame, side margins or rounded corners. The headline sits on the photo and stays readable at every width.
- One clear idea per section. Vary the composition down the page: never the same layout twice in a row.
- **No rounded card grids.** Use hairline rows, large type, asymmetric columns, or photo beside text.
- Square photo corners. 4px radius at most, on buttons and fields only.
- No drop shadows for depth. Use photography, scale and space.
- Design mobile as its own composition, not a squeezed desktop.

## Color

- **No flat generic colors.** No default blue, no gray-on-white template look, no pastel panels filling space where a photo or real content should be.
- Color comes from the photography and the clinic's own blue. Current anchors: ink `#0A1628`, clinical blue `#3F6F96`, brand teal `#5A92BE`, white.
- Every color has one job. Clinical blue means "you can act on this".
- Gradients only to keep text readable over a photo.

## Type

- Current pair: Newsreader (serif, headlines) and Hanken Grotesk (everything else). Two families at most.
- Hierarchy comes from size and space, not from bold, color or capitals.
- Many patients are older: reading text is never under 16px.
- Sentence case. Check long Spanish words for ugly breaks on mobile.

## Photography

- The real clinic, real doctors, real treatment. Photos carry the page, so choose the photo before the layout.
- No obvious stock, no generated people, no fake interiors. If the right photo doesn't exist, tell Ian what to shoot.
- Calm, natural grading. Faces and hands are never covered by text.

## Motion

- Quiet and short, and it plays once. Use the existing reveal in `useReveal.js`.
- **No gimmicky 3D:** no floating objects, spinning joints, tilting cards or WebGL backgrounds. 3D is allowed only if it explains something medical and Ian approves it.
- Nothing may delay reading or booking. Always respect reduced motion.

## Must always work

- Phone and WhatsApp reachable without hunting on every page.
- Text contrast of at least 4.5:1 (3:1 for large text), including over photos.
- Visible keyboard focus, 44px touch targets, no sideways scroll from 360px up.
- Hero image fast on a phone: AVIF or WebP at several sizes.

## Banned: AI slop

If one of these appears, the section isn't done.

**Layout**
- Three equal cards with an icon, a title and two lines of text
- Bento grids
- Everything centered, section after section
- A row of big stats used as filler
- A headline in one half and a floating mockup in the other
- Accent stripes down the side of a box

**Surface**
- Purple or blue-to-violet gradients, gradient text, glowing blobs
- Glass panels, soft shadows on everything, pill buttons and pill badges
- Grain, dot grids or blueprint lines added as "texture"
- Cream background with a terracotta accent as a shortcut to "premium"

**Type and icons**
- Small uppercase label above every heading
- One italic or colored word in every headline
- Numbered section labels (01, 02, 03) that don't describe a real sequence
- Emoji, sparkles, decorative icons, arrows on links

**Motion**
- Everything fading up at the same speed
- Counters ticking up, marquees, custom cursors, parallax for its own sake

**Copy**
- "Clase mundial", "de vanguardia", "de élite", "soluciones integrales", "tu salud es nuestra prioridad"
- Claims without a source, invented numbers, invented testimonials
- Three-word slogans split by periods

## Where today's site differs from this brief

Known gaps, recorded so nobody copies them. Don't fix them unless Ian asks for that section.

- Inner pages open on a flat pale blue band (`PageHeader.jsx`), not a full-bleed photo.
- Pale blue `mist` panels alternate with white down most pages.
- The hero has counting stats, an uppercase label and a colored second line.
- Uppercase labels sit above the titles on inner pages.
- Copy uses "clase mundial", "de vanguardia" and "élite".
- The WhatsApp button has a shadow.

## Decisions

Add a line when Ian approves a direction: date, page or section, what was chosen and why.
