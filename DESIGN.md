# Península OC: style brief

## Overview

**The feeling:** a well-set printed brochure for an excellent clinic. Calm, assured, warm,
established. Premium comes from photography, typography and spacing, not from effects.

**The visitor:** someone in pain or an athlete who wants to get back to it, often older, usually on
a phone. They need to trust these doctors and reach the clinic without hunting for how.

**The test:** cover the logo. If the page could belong to any clinic, startup or template, it
isn't done.

This brief sets direction. Exact token values live in `src/index.css`; the reasoning behind the
current design is in `design-dna.json`.

## Colors

| Token | Value | Use |
|---|---|---|
| `ink` | `#0A1628` | Headings; the footer surface. Not for buttons or other sections |
| `ink-soft` | `#2E3440` | Body text |
| `muted` | `#5B6470` | Secondary text |
| `primary` | `#3F6F96` | Filled buttons, hover, small accents |
| `teal` | `#5A92BE` | Brand blue from the logo, sparingly; too light for small text on white |
| `mist` | `#E6EDF4` | Alternate section surface |
| `line` | `#E3E6EA` | Hairlines |
| `paper` | `#FFFFFF` | Main surface |

**No flat, generic color.** Color should come from the brand and the photographs: scrubs, wood,
glass, desert light. A solid block of color is not a design idea by itself. If a section feels
empty, fix it with a photograph, stronger type or better composition, not a tinted background.
Avoid stock medical teal, default Tailwind blues and grays, and gradients used as decoration.
A dark gradient over a photo is fine when text needs it to be readable.

## Typography

- **Newsreader** (serif) for headlines, figures and quotes. **Hanken Grotesk** for everything else.
- Big, confident headlines against quiet body text. Contrast comes from size and tone; no italics,
  no gradient text.
- Sentence case. Small uppercase kickers are rare: at most one per page.
- Body 16px on mobile, 17px on desktop, never smaller for reading text. Lines under about 70 characters.
- Check Spanish line breaks on mobile: no stranded single words in headlines.

## Layout

- **Full-bleed heroes.** Photos run edge to edge and carry the first screen. Never a photo in a
  rounded box, and never text on the left with a framed image on the right.
- Hero text sits on a calm part of the photo. Check the crop at desktop and mobile: faces stay
  visible, and signage in the photo doesn't fight the headline.
- **No rounded card grids.** Use hairline rows, editorial columns, large photographs, or a single
  strong statement instead.
- Vary composition down the page. Two neighboring sections shouldn't share the same skeleton.
- Content up to 1400px wide, with generous vertical space (80-112px per section on desktop).
- Mobile is designed, not just stacked.

## Elevation & Depth

Depth comes from photography, scale and overlap, not drop shadows, glass or glow. The hero that
stays pinned while the page slides over it is the site's one signature move.

## Shapes

Square photos. Buttons and fields use a 4px radius. No pills, no blobs, no circles behind icons.

## Components

- **Buttons:** `.btn` variants, 48px tall. One primary action per section.
- **Links:** `.link-line` (a line that draws in on hover) instead of arrows.
- **Lists and services:** hairline rows, with the whole row clickable.
- **Doctors:** real portraits, equal treatment, name, specialty and credentials.
- **Icons:** only functional ones (phone, mail, WhatsApp, menu).

### Photography

Real clinic, real doctors, real light. Slightly desaturated. Prefer photos of people working or
moving over people posing. No stock doctors with crossed arms, and no AI-generated people or
facilities. If the right photo doesn't exist, tell Ian what to shoot rather than filling the gap.

**Exception, approved by Ian for this portfolio demo:** the three doctor portraits are licensed stock
photos. They must stay candid, in natural light and in real settings, show no other person's name or
credentials, and be listed in `source-images/CREDITS.md`.

### Motion

Minimal and quiet: one fade-and-rise, 800ms, once per element, from `useReveal.js`. Hover changes
are color, underline or a slow 1.03 photo zoom.

**No gimmicky 3D:** no spinning bones or joints, tilting cards, floating objects, particle fields or
WebGL backgrounds. Motion has to help someone understand or notice something.

### Voice

Spanish, "tú", warm, direct and factual. Say what the clinic does, for whom, and what to do next.
No promised outcomes.

## Do's and Don'ts

**Do**

- Give each page one memorable moment and keep the rest quiet.
- Let one element lead each section.
- Make phone and WhatsApp easy to reach at every size.
- Borrow principles from references (scale, rhythm, cropping), never their layouts or assets.

### Banned: AI slop

If any of these appears, the work isn't finished.

**Layout**
- Grids of three or four identical rounded cards, with or without icons
- Bento grids
- Split hero: text left, framed image or mockup right
- Centered headline, subtitle and two buttons on a plain or gradient background
- The template order: hero, logo strip, three features, stats, testimonials, call to action
- Rows of big numbers used as filler

**Color and surface**
- Purple-to-blue gradients, mesh gradients, aurora blobs, glows
- Glassmorphism, neumorphism, soft shadows on everything
- Cream background with serif and terracotta accent
- Near-black background with one neon accent
- Flat tinted boxes standing in for photography

**Type and detail**
- Inter, Roboto, Poppins or system fonts as the visible brand voice
- Gradient text, or one italic word for "elegance"
- A small uppercase label above every heading
- Pill badges, "New" chips, colored left borders on cards
- Numbered labels (01, 02, 03) on things that aren't a sequence
- Emoji, sparkles, or icons in tinted circles
- Arrows on every link

**Motion**
- Everything fading up at once, tilt on hover, cursor followers, marquees
- 3D anatomy, floating objects, particles

**Content**
- "Tu salud, nuestra prioridad", "Más que una clínica", "Llevamos X al siguiente nivel"
- "No solo X, sino Y" sentences and lists of three adjectives
- Invented numbers, credentials, reviews or partner logos
- AI-generated doctors and patients, or posed stock ones

### Where the current site doesn't match yet

Recorded for the redesign. Don't fix these without a direction Ian has approved.

- Only the home page has a full-bleed photo hero. Interior pages open on a flat `mist` block with
  centered text (`PageHeader.jsx`).
- The home page alternates white and `mist` with no photography between the hero and the doctors.
- Hero text overlaps the lettering on the clinic door in the photo.
- Interior page headers use an uppercase kicker by default.
- The floating WhatsApp button has a drop shadow and covers a footer link on desktop.
