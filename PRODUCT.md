# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Primary (stated by the owner): people in Mexicali with a joint, spine or sports injury, many of them older adults. They are in pain or worried, often on a phone, and need to decide whether to trust this clinic and how to reach it.
- Secondary (inferred from site content): athletes and active adults returning to sport, and relatives who arrange care for a parent.

## Product Purpose
Public website of Península OC, an orthopaedics, traumatology, sports medicine and physical therapy clinic in Mexicali, Baja California. It should make a visitor feel appreciated, comfortable and in good hands, then make it easy to call, write on WhatsApp or visit.

## Positioning
Subspecialists by joint, trained at Hospital for Special Surgery and Mayo Clinic, seen locally in Mexicali, in Spanish and English (source: src/data/doctors.js; not independently verified).

## Operating Context
- Booking happens by phone (686 551 0099) and WhatsApp (52 686 551 0099). There is no online scheduling system.
- The clinic is at Av. Reforma #1089, corner of Calle C, Mexicali.

## Capabilities and Constraints
- React 19, Vite, Tailwind 4, React Router. Site copy is in Spanish (Mexico).
- The contact form has no backend: it writes a WhatsApp message that the patient sends.
- Opening hours (confirmed by the owner, as on the clinic door): Mon to Fri 9:00 to 20:00, Sat 10:00 to 16:00, closed Sunday.
- The three listed doctors are placeholders (confirmed by the owner). `PLACEHOLDER_TEAM` in src/data/doctors.js shows the "de muestra" labels until the real team replaces them.

## Brand Commitments
- Name and logo: Península OC, Orthopaedic Clinic (public/Logo.png, public/LogoWhite.png).
- White and blue, professional and minimal. Not childish, not cluttered. Sections run from edge to edge, on solid grounds: white, one quiet pale tint, and navy only for the footer. The contact band above it is white, and whatever precedes the band is tinted, so no two neighbours share a ground. Never gradients, fades, masks or glows on sections or photographs; photographs are sharp and cut square. Logo blue only for links and buttons. One button everywhere (src/components/ActionButton.jsx, chosen by the owner): solid fill, icon, what it does, a second line with what happens next, and a solid lower edge that sinks when pressed. Never outline or pill buttons; the second line must match where the link really goes. Lists start closed; nothing is preselected for the visitor. The four pages, doctors first, are plain links in the header from tablets up. Phones get a full-screen white menu that works the way people expect: logo and Cerrar, booking with today's hours, then rows with icon, name and arrow and the current page marked. No posters, oversized words or photo concepts in the menu, and never a drop-down that covers part of the screen. On the home page, testimonials show one patient, one sentence at a time, at every size. The Testimonios page (src/components/PatientStory.jsx) tells one patient's story at a time, in the owner's choice of words only: a headline that says what they got back, then their own sentences, each on its own line, all readable at once, the last one largest, then a single link to the next story. The page scrolls normally: nothing is pinned or tied to the scroll, which felt frozen. No stock photos of strangers, split screens, columns or choices to pick from; a patient's real photo opens the story once there is one. No figures or statistics on that page. Text sits in a comfortable central column, never pinned to the left edge. There are two arrangements, phone (below 48rem) and desktop (from 48rem up, tablets included); the root size in src/index.css scales each one to the screen, so sizes are always in rem. Things side by side share their rows (subgrid): names, text and links never sit at different heights. On phones every heading, intro and quote is centred (class `mid`); only ruled rows, form fields and long biographies read from the left. No boxes, no floating cards, no 3D or invented concepts.
- The hero photo (doctor at the clinic entrance) stays.

## Evidence on Hand
- Real: the hero photo, address, phone, WhatsApp, email.
- To be confirmed by the clinic before launch: doctor names, credentials, equipment list.
- Invented for the design, says the owner: every patient testimonial. They carry a "de muestra" label (PLACEHOLDER_STORIES in src/data/stories.js) until real ones, given with permission, replace them. The invented figures (surgeries, satisfaction, complications) are off the site; do not bring them back without the clinic's records.
- Absent, never to be fabricated: prices, insurance accepted, response times, awards, photos of the interior.

## Product Principles
1. A worried person should feel attended to before they feel impressed.
2. The next step (call, WhatsApp, visit) is always in sight and never more than one tap away.
3. Say who will see you and what will happen; specifics reassure more than adjectives.
4. Calm is not empty: every screen carries something a patient needs.

5. People scan; they do not read. Before showing any section, ask: would someone scrolling past stop for this? One idea per section, one sentence of support, no paragraph over about 20 words outside a doctor's biography. Patients speak in one sentence. When in doubt, remove. Never add text to fill space.

## Accessibility & Inclusion
Many visitors are older adults: large type, strong contrast, large targets, visible labels, no information hidden behind hover, reduced motion respected.
