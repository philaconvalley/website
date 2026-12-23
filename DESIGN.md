# DESIGN.md — PhilaCon Valley website

The **decision layer** for design work on this site: the visual thesis, the motion contract, and the rules that govern change.

> **Neither this file nor `docs/design-system.md` is the top of the chain.** The canonical design system is **PhilaCon Valley Brand Identity Guidebook Edition 1.2** (08/21/2026), held privately by the org. It replaced Edition 1.0. Maintainers with access should read it before making visual changes; outside contributors should follow `docs/design-system.md` and this file, which implement it.
>
> **Migration done (launched 10/19/2026, #213).** `tailwind.config.mjs` and `docs/design-system.md` hold Edition 1.2 values. Two 1.0 tokens, `brand-cream` and `brand-salmon`, stay defined until the pages that use them are rebuilt. Do not use them in new work. If those files and this one disagree, that is a bug, and the Book wins. The Edition 1.3 draft (09/25/2026) is **not** canonical. Do not take values from it.
>
> **A secondhand palette is not the design system.** Values copied from an older file, a screenshot, or another deck drift silently and have caused real rework. Take token values from `tailwind.config.mjs` and `docs/design-system.md`, never from a sibling artifact that merely looks right.
>
> Three layers, and each defers upward:
>
> | Layer                            | Owns                                                                        | Audience                                  |
> | -------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------- |
> | **Brand Book Ed. 1.2** (private) | The system itself — palette, type, mascot, the Flock, voice, taglines       | Canonical. Everything else implements it. |
> | `docs/design-system.md`          | _What the values are_ in this codebase — tokens, variants, hero assignments | Someone making a change                   |
> | `DESIGN.md` (this file)          | _Why they are what they are and what must stay true_                        | Someone deciding a change                 |
>
> **Do not duplicate token values here.** If a value appears in two layers and they disagree, the higher layer wins and the lower one is a bug. `docs/design-system.md` has not been formally reconciled against the Book — treat any conflict as the Book's win until it has.

## Voice and vocabulary

Owned by the Brand Book's Voice & Tone section. Summarized here only where the site currently breaks it.

**We sound like a neighbor, not a brand.** Direct, credible, warm — a trusted organizer. Never corporate, never startup-hype. Short sentences. The reader is always "you"; we are always "we."

**The five taglines each have one job.** Edition 1.2, p04, "The tagline system". They are not interchangeable, and the surface decides which one applies:

| Book label    | Line                                                          | Where                                                           |
| ------------- | ------------------------------------------------------------- | --------------------------------------------------------------- |
| Hero          | **"Come as you are. Leave with a flock."**                    | **Home headline**                                               |
| Mission       | "Making Philly the tech hub it's meant to be: by us, for us." | Mission statements. "By us, for us." alone, sparingly           |
| Encouragement | **"Show up before you feel ready."**                          | Event openings, onboarding, first-timer touchpoints — **Join**  |
| Closing       | "A pigeon flies alone. A flock goes much further."            | Recruitment, community moments, email sign-offs, closing slides |
| Access        | "Free, forever, for us."                                      | Cost and access claims — About                                  |

Edition 1.0 had a fourth line, "You find your people to build with you, not just for you." Edition 1.2 drops it, and the site does not use it. Do not bring it back without the Brand Steward.

### The event is a Lab

**Decided 08/09/2026.** The flagship hands-on event is a **Lab**. This settles a three-way split:

- **"Collab Lab"** — what the site said in 14+ places (README, Code of Conduct, Join, Events, Support, Projects, Arcade, `docs/writing-guide.md`). **Renamed to "Lab".**
- **"Builder Night"** — invented during the homepage redesign and never reconciled with anything. **Retired.**
- **"Lab"** — the winner, and it matches the event-format taxonomy the team defined on 07/08/2026: _"Lab is for structured, skill-focused sessions with a single objective."_

The rename was mechanical but wide, touching a component name and two e2e spec filenames. It shipped as **its own commit**, separate from any visual change, so a bisect can tell copy churn from design churn.

### The homepage headline

**"Come as you are. Leave with a flock."** started as a site invention riffing on the motto. **Decided 08/09/2026: it stays, and it should be promoted to a documented line in the Book.** **Done:** Edition 1.2 lists it as the Hero line (p04) and puts it on its cover.

**The line under it must say what happens at PhilaCon. Decided 10/15/2026, from Diego's review.** A first-time visitor has no idea what the org does. The current line says who it is for and what it costs ("Free, in person, and open before you feel ready"), but not what you do there. The Home PR rewrites it to name the activity, for example hands-on nights where people build real tech together. Every fact in it must be confirmed by Waskar (evidence contract).

> **The Book owns the taglines.** It is maintained outside this repo by the brand team. A new line is their call and their file, so the site does not invent more lines.

**Hard rules, all currently violated or at risk:**

1. **Sentence case. Always. Never title case.** The rule covers headings _and_ buttons. **Swept sitewide 08/09/2026 in its own commit** — 104 replacements across 12 pages, 83 in headings and 21 in button and CTA labels — before the redesign, so the redesign cannot be blamed for copy churn. Program and surface names stay capitalized as proper nouns: PhilaCon Valley, Philly, Discord, Open Collective, The Arcade, Lab, PATCH.
   **Amended 10/15/2026: display type renders uppercase.** `h1`–`h3`, the hero stickers, and the marquee band use `text-transform: uppercase`, as Edition 1.2 sets its own headlines. **The source text stays in sentence case.** **Exception, 10/15/2026: a heading that holds a project or game name keeps the name's own case** (`normal-case`), as the mockup does on Projects and Arcade. Capitals would turn `projectionMapper` into PROJECTIONMAPPER and erase the word breaks. Event and guide titles stay uppercase, also as the mockup does. The uppercase is a presentation layer only, so the copy still reads correctly in search results, link previews, and when CSS fails. Buttons, body copy, labels, and nav stay in sentence case on screen too. Never type a heading in capitals in the source. Headings inside `.prose` article bodies keep sentence case on screen: they are reading aids on Read surfaces, not display type.
2. **"By us, for us." is never capitalized as "By Us, For Us."** The Book calls this out by name. About violated it until the 08/09/2026 sweep; watch for it returning.
3. **Banned vocabulary:** leverage, elevate, synergy, unlock, 10x, ecosystem. Currently clean — keep it that way. Use build language: ship, make, show up, pair up.
4. **Singular they. "Everyone", "y'all", "folks". Never "guys."**
5. **No emoji in chrome.** The one documented exception is a single Unicode arrow on CTAs: "Join us →".
6. **The sniff test:** if it could appear unchanged on a Fortune 500 DEI press release, it is wrong. BIPOC and LGBTQIA+ folks are never a "niche audience" — they are the audience.

## Visual thesis

**Loud, flat, and hand-made — a sticker sheet, not a SaaS page.** Revised 10/15/2026 for Edition 1.2. The old thesis said "retro-warm"; the new one turns the volume up. The site reads like a printed zine of stickers on a yellow wall, and it earns that from five decisions working together. None of them survive alone:

1. **Heavy, rounded, uppercase display type.** Baloo 2 at 800 for every heading, set uppercase (see voice rule 1), with tight leading near `0.9`. The roundness is the personality, and the capitals give it the poster voice of the Book's own headlines. Tracking is size-specific, per `apple-design` §15: slightly negative on the largest display sizes, near zero on `h3`, and clearly positive (`0.14em` or more) on the small uppercase Nunito labels. One `letter-spacing` value for all sizes is wrong somewhere.
2. **A solid ink outline on everything that is an object.** Cards, buttons, pills, stickers, the hero photo, and section edges carry a 2px ink border (3px on the hero stickers and the highlighted headline word). The Book: _"Keep the ink outline."_ The outline is also the Book's escape hatch for color pairs that do not separate on their own.
3. **Hard offset shadows in solid ink.** Zero blur, full-opacity ink, offset down-right (small on buttons, larger on cards and hero objects). The low-alpha shadows of the 1.0 build are retired. This is still the single most identity-bearing token in the system: a blurred shadow anywhere breaks the world more than a wrong color would.
4. **Generous corners and stadium pills.** The Book specifies 18–24px on cards and full stadium radius on buttons and tags. Sticker objects tilt a few degrees off the grid, which is the one place the layout is allowed to look hand-placed.
5. **Golden Yellow and White ground, warm accents, no greys.** Edition 1.2 drops cream: _"Golden Yellow carries most surfaces. White is the light neutral."_ Hot Pink, Coral Pink, and Amber accent. Ink is the dark field for whole sections, not just header and footer. **There is no grey anywhere**, including body text. Body text is ink, and secondary text on ink is white. Sky Blue is the Book's _"deliberate exception and never a background"_. Purple _"belongs to the keyboard"_, so it is not a hero color in this build.

**Anti-references:** clean SaaS minimalism, glassmorphism and frosted glass, dark-mode-first dashboards, thin light-weight type, blurred drop shadows, grey neutrals, gradients of any kind.

**Declined from `apple-design`:** §12 recommends translucent, blurred chrome (`backdrop-filter`) for nav and toolbars. The Book bans frosted glass, and the brand wins. The sticky header is an opaque Golden Yellow bar with an ink bottom border.

## The evidence contract

The visual thesis governs how the site looks. This governs what it is allowed to _say_, and it is the harder constraint.

PhilaCon Valley's claim about itself is that it is hands-on: _"No lectures. No passive learning."_ A page that makes that claim in paragraphs refutes it in the same breath. **The site must demonstrate what it says it is.** Prose describing hands-on community is the single most off-brand thing this codebase can ship, and it is currently the most common.

### The ladder

Every claim gets made at the highest rung it can reach. Rungs, strongest first:

| Rung                | Form                                                                                         | What makes it strong                                     |
| ------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1 · **Playable**    | The visitor does the thing. Arcade cabinets.                                                 | The claim is not asserted, it is experienced.            |
| 2 · **Live**        | Build-time real data — Luma events, GitHub PRs, the three homepage numbers.                  | It can be wrong or empty, which is why it reads as true. |
| 3 · **Documentary** | Real photographs of real nights and real faces.                                              | Unfakeable. Requires cleared assets.                     |
| 4 · **Enacted**     | Motion that performs the claim rather than decorating it — the Lab track on the Events page. | The argument happens in time, not in a sentence.         |
| 5 · **Prose**       | Words.                                                                                       | Last resort.                                             |

**One argument, one rung, one place.** If a section's point is already carried above, its prose is _deleted_, not shortened. About currently argues "tech excluded us and this is the room where it doesn't" in three separate sections plus the founder's note. That is one argument, and it gets one home.

### Rules

1. **Every surface carries at least one non-prose element above rung 5.** A page that cannot reach rung 4 has a content problem, not a design problem, and the fix is content — not more copy.
2. **Prose budget, by mode.** Measured on the **built** page, not the source, because components expand. Count every word inside `<main>` — headings included — then subtract three things, each for a stated reason:

   | Subtract                                 | Because                                                                                                                    |
   | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
   | `<pre>` / `<code>` content               | Commands are artifacts, not sentences. A `git clone` line is evidence.                                                     |
   | The interior of a rung-1 operable object | It is the proof, not a claim about the proof. **Capped separately at 120 words** so it cannot become an essay in disguise. |
   | Anything outside `<main>`                | Nav and footer are chrome, and are shared.                                                                                 |

   _Headings count._ An earlier draft of this rule said they were excluded while every baseline below was measured with them included; the numbers were right and the sentence was wrong. This is the reproducible definition — Join measures 154 page prose plus 117 object interior under it.

   | Mode     | Budget | Today                                                         |
   | -------- | ------ | ------------------------------------------------------------- |
   | Persuade | ≤ 250  | Home **183** ✓ · Join 307 · Support 321                       |
   | Read     | ≤ 550  | About **317** ✓ (rewritten in #131; figure was stale)         |
   | Operate  | ≤ 200  | Events 198 ✓ · Projects 176 ✓ · Resources 150 ✓ · Contact 208 |

   The homepage already lives inside its budget while making the strongest argument on the site. It is the proof the budget is achievable, not an aspiration.

   The Read allowance is 550 rather than 400 for one named reason, decided 08/09/2026: **About states its six values explicitly**, because sponsors, grant reviewers, and prospective members need something they can point at, and demonstration alone does not survive being quoted in a funding application. That is a ceiling bought for a specific purpose, not general headroom. Prose that is not the values statement is still held to 400.

3. **Generic icon cards are banned — the treatment, not the content.** A grid of stock outline icons in rounded squares, each over a heading and a paragraph, is the clean-SaaS anti-reference wearing brand colors: decoration standing exactly where evidence should be. About's six value cards are the reference case and the icons come out. **The six values themselves stay** and get re-set as a typographic statement or paired with real documentary imagery. Stock iconography is never a substitute for evidence anywhere on this site.
4. **Thin is not lean.** Events, Projects, and Resources sit inside budget because they are nearly empty, not because they are disciplined. Under-budget with nothing above rung 5 is the same defect as over-budget, and it fails rule 1.
5. **A surface may not describe a thing the site could show instead.** "What We Do" listing four event types in prose, while an events collection and a live Luma feed exist, is the canonical violation.

### PATCH belongs on the site

**Decided 08/09/2026: yes, and it is the strongest evidence the org has.** PATCH is a defined series with written doctrine, a tagline (_"Learn it. Build it. Take it home."_), physical stickers, and collectible digital artifacts — and it appears nowhere on the website.

Two lines from the series doctrine are this contract restated in the org's own words, written before it:

- **"The takeaway is proof, not a souvenir."** That is rung 1 and rung 3, defined by the people who run the events.
- **"I did not know people could do this."** The north-star feeling of a PATCH room, and a better statement of what a visitor should feel on this site than anything currently written on it.

The series also already runs on the ladder: the hook happens _before_ the room (attendees tap in with the NFC tech the session teaches), and each event carries the previous one inside it. A site that describes this in paragraphs would be repeating the exact mistake the doctrine warns about.

**Scope note:** the doctrine states speaker formats are still unnamed, and _"until all formats have names, marketing will blur them and attendees will not know what they are walking into."_ The site should present **PATCH** and **Lab**, which are defined, and stay silent on the third until it has a name.

### The operable object

What makes the Arcade work is not that it contains games. It is that a cabinet is **an object you operate rather than a card you read** — it has a face, a state, and a response to being touched. That device generalizes past games, and it is the primary vehicle for rung 1 elsewhere on the site.

Constraints on any new operable object, and all of them are hard:

- **Non-negotiably keyboard-operable, and legible without operating it.** Playable proof that a visitor cannot run — no keyboard, no pointer, reduced motion, JS blocked — must fall back to a still frame plus caption that still makes the argument. Proof that fails for some visitors is not proof, it is exclusion, on a site whose entire thesis is the opposite.
- **Never autoplays.** The visitor starts it.
- **Alpine.js or vanilla, self-hosted, CSP-clean.** No React, no CDN. See PRODUCT.md.
- **Does not spend the loop budget.** The motion contract below reserves infinite motion for the Lab narrative; an idle-attracting cabinet is a second loop and is not permitted.
- **CSS only. No spring library, no rAF physics engine — decided 08/09/2026.** Operable objects are limited to what CSS transitions, `:active`, and state classes can express: press feedback, state changes, staged reveals, progress. This keeps one motion vocabulary, no new dependency, a clean CSP story, and a codebase a first-time contributor can still read — which is half this repo's purpose. **The cost is accepted explicitly:** true drag, throw, and velocity handoff are out of reach, so an object that genuinely needs them is a signal to revisit this decision through `animate`, not to quietly add a library.

Foundations for these, per `apple-design` (cited, not restated). The first two are achievable in CSS and are required; the third is the reason springs were declined rather than forgotten:

- **Respond on pointer-down, not on release.** Feedback on `:active`, instantly. Waiting for `click` feels dead.
- **Keep feedback continuous _during_ an interaction**, not only at its end.
- Interruptible, velocity-aware motion wants springs animating from the current presentation value — genuinely better for gesture, and genuinely not what this site is buying. Objects are scoped to stay inside what CSS does well instead of approximating physics badly.

### The work leads

**Decided 12/22/2026 (Waskar), for Studio.** Where client work exists, it is the largest thing in its section, and the words around it step back.

- **An offer with a story is a verb and one sentence** on the section's color ("We build."). It is not a card. The client's card is the only card.
- **An offer with no story keeps its full color card.** There is no work for it to crowd.
- **Say it once.** The offer heading names the service, so the client's card does not repeat it in a tag.
- **The new site is large and comes first.** The old site is small beside it.

The outlines, colors, and hard shadows do not change. This borrows Apple's focus, not its look.

## Color rhythm

Beyond the token table in `docs/design-system.md`, one systemic rule: **each page owns a hero color, and sections alternate White → Ink → one saturated field** to create vertical rhythm. The Book: _"Hero color rotates by page."_ The hero color is a page's identity; changing one is a product decision, not a styling tweak.

**Hero assignments, decided 10/15/2026** (from the redesign mockup; the foundation PR moved this table into `docs/design-system.md`, which now owns it):

| Hero          | Pages               |
| ------------- | ------------------- |
| Golden Yellow | Home · About · Join |
| Hot Pink      | Events              |
| Amber         | Projects · Contact  |
| Coral Pink    | Support             |
| Ink           | Arcade              |
| White         | Resources           |

**Every page closes the same way:** the pigeon section on Golden Yellow, over a solid ink Philadelphia skyline that runs into the ink footer. The mockup drew this section in sky blue. Sky Blue is never a background, so it moved to Golden Yellow (decided 10/15/2026).

**Contrast contract.** Ink text on every warm field: Golden Yellow, Amber, Hot Pink, Coral Pink, and White. White text only on Ink (and on Purple, if Purple ever returns as a field). The Book: _"Ink reads cleanly on warm colors. White reads cleanly on Purple or Ink."_ This replaces the 1.0 rule of white text on coral and pink heroes. That rule rested on a wrong figure: white on coral measures 3.1:1, not 4.9:1, and white on Purple is 3.6:1, so even the Book's "white reads cleanly on Purple" holds only for large display text. Ratios: `docs/design-system.md`, "Contrast". Any new field color gets checked before it ships.

## Type scale

Defined in `src/styles/global.css` `@layer base` as fluid `clamp()` steps in `rem`, so the visitor's text-size setting still scales them (`apple-design` §15). Matched to Diego's mockup at 1440px on 10/15/2026:

| Level | 390px phone | 1440px desktop | Line height | Tracking | Mockup at 1440px   |
| ----- | ----------- | -------------- | ----------- | -------- | ------------------ |
| h1    | 44px        | 115px          | 0.9         | -0.02em  | 115px (Home 121px) |
| h2    | 36px        | 80px           | 0.95        | -0.015em | 80px               |
| h3    | 24px        | 34px           | 1.0         | 0        | 28–34px            |

Every heading is Baloo 2 at 800, uppercase through CSS. On 10/15/2026 the 89 `font-bold` classes on `h1`–`h3` tags were removed sitewide, so no heading renders at 700 any more.

**Pages still override the sizes.** About 80 size classes (`text-3xl`, `text-5xl`, and similar) remain on page headings from the old design. Each page PR removes its own, so the scale above takes over page by page. The rule against opt-outs still holds: a page that needs a size the scale does not give is a signal the scale is wrong, not a reason for a local override. The Arcade `h1` (144px in the mockup) is the one candidate exception; decide it in the Arcade PR.

## Motion contract

The strongest existing part of this system and the least documented outside code comments. Two families, and the distinction is an accessibility boundary, not a naming convention:

| Family         | Behavior              | Purpose                                                                            |
| -------------- | --------------------- | ---------------------------------------------------------------------------------- |
| `.pcv-enter-*` | Runs **once** on load | Entrances — word, rise, stat, bar                                                  |
| `.pcv-loop-*`  | Runs **forever**      | Narrates the Lab story: a dot arrives alone, two more join, you leave with a thing |

**Rules:**

1. **The site has no endless loop (Waskar, 10/16/2026).** The LabTrack loop on Events was retired when the Events page moved to the redesign. Its job, showing how a night goes, belonged to the night timeline (`NightTimeline.astro`) on About until the site audit (10/18/2026) removed that repeat; Home's static "How a Lab night works" cards are now the one timeline. Events dropped it on 10/16/2026, because the mockup has no timeline there; its four "First time?" points play with the same system instead (numbers pop in like the dots, text rises, no segments). Join's role ladder uses it too (10/17/2026): each role card rises and its number pops in, showing the build-up from Neighbor to Voice. It plays once each time it comes into view and stops in its final state. Do not add a looping element without a review by `animate`: a loop costs frames and battery, and it needs a pause control past five seconds (WCAG 2.2.2). History: the loop moved from Home to Events on 10/15/2026, from Diego's review, because on Home it made PhilaCon read as a one-night event.
2. **Every animated element must be legible in its final state**, because `prefers-reduced-motion` freezes it exactly there. **Print shows the final state too** (`@media print` in `global.css`, 10/17/2026). Before that rule, a live number that never scrolled into view printed as "000", and the night steps printed blank.
3. **The reduced-motion block is deliberately unlayered** (outside `@layer`) so it wins against Tailwind's cascade order regardless of layer sorting. Do not move it into a layer.
4. **Animate `transform` and `opacity`, never layout properties.** The night timeline's line segments draw with `scaleX` and `scaleY`, which composite. **Scaling is only safe on them because each is a childless 2px line with no border-radius.** It is the wrong fix for the nav pill — see rule 5.
5. **The desktop nav pill moves by `clip-path`, not by `width` or `scaleX`.** It slides for the mouse and jumps for the keyboard (no transition on focus), since Tab is keyboard-initiated. The pill spans the whole nav, and `clip-path: inset(... round 9999px)` shows only the part under the current link (motion review, 10/17/2026). This keeps the move off layout, and the `round` keeps the ends fully round, which `scaleX` would squash into ellipses. It was a `width` transition until then. 200ms, `ease-out`.
6. **Standard easing is `cubic-bezier(0.22, 1, 0.36, 1)`**, the Tailwind token `ease-out` since 10/15/2026. On-screen movement uses `cubic-bezier(0.77, 0, 0.175, 1)`, the token `ease-in-out`. Use the tokens; do not paste curves inline. Original note: for entrances and joins — a decelerating ease-out. Durations cluster at 0.8–1.0s for entrances and 8s for the loop cycle. Hero entrances exceed the 300ms UI budget on purpose: they are once-per-session display motion on a Persuade surface.
7. **Never `ease-in`, and never `transition: all`.** `ease-in` delays the moment the user is watching; `transition: all` animates whatever happens to differ, off the GPU. Name the properties.
8. **Hover motion is gated to real pointers** by `future.hoverOnlyWhenSupported` in `tailwind.config.mjs`, so every `hover:` utility compiles inside `@media (hover: hover)`. Hand-written CSS `:hover` rules must gate themselves. Every pressable sticker also answers `:active` (pointer-down) in 100ms; the arcade cabinet drops 2px. **Hover gating means a phone gets no hover state, so every tappable element needs its own `:active` state** (10/17/2026). The phone menu links fill Hot Pink on press, the menu button uses `.lift`, and the FAQ's + presses to 0.9 (`.faq-summary` in `global.css`). Tailwind's `active:` is not hover-gated.
9. **New motion goes through the `animate` skill**, per the design-team charter. `impeccable animate` is not used on this repo.
10. **The marquee band is static. Decided 10/15/2026.** The redesign mockup scrolls it forever. That would be an endless loop, and rule 1 allows none: the marquee only decorates. The band ships as a still row of words. It stays `aria-hidden`, because its words repeat what the page says elsewhere.
11. **Hover and press on sticker objects. Built 10/15/2026 (Stage 5), revised after `/review-animations`.** The Book: cards _"shadow grows on hover"_. **Hover** moves the object 2px up-left while its ink shadow grows; **press** (`:active`, pointer-down, per `apple-design` §1) pushes it 2px down-right while the shadow shrinks by 2px, so the shadow's outer edge never moves. Built as the `.lift` class (filled buttons) and `.card` in `global.css`, plus `.lift-parent` / `.lift-child` where a whole link is the hit area but only one sticker inside it moves (the crew photos on About, 10/23/2026): the shadow offset is a registered custom property, `--lift` (rest / hover / press: 4/6/2px; `.lift-sm` 3/6/1px; `.card` 6/9/4px). **Only `transform` and `--lift` transition, never `box-shadow`**, because `box-shadow` also carries the two-tone focus ring, and the ring must snap: keyboard actions get no animation. Press takes 100ms, release and hover 150ms, with `ease-out`. Movement is gated by hover capability and `prefers-reduced-motion`. The `outline-light` Button variant has no shadow, so it keeps a 0.97 scale press. Browsers without `@property` (before Firefox 128, Safari 16.4) show the shadow change without animation. Guarded by `e2e/button-press.spec.ts` and `e2e/focus-ring.spec.ts`.
12. **Reduced motion keeps the meaning.** Per `apple-design` §14, reduced motion swaps movement for a still state, not for nothing. Hover lift and press drop become a shadow-size change with no translate: every translate is behind `motion-safe:`, and the shadow change is not. The night timeline shows its final state with one fade (rule 2).
13. **The header mark hangs, then tucks. Decided 10/15/2026** in the header prototype. At the top of the page the pigeon head hangs over the bar's ink edge, tilted and larger. Once the visitor scrolls past 8px, or opens the phone menu, it tucks inside the bar so it never covers content. Hang is the server-rendered default, so a page that loads at the top never moves. The move is `transform` only, on an image whose layout box never changes. It uses 240ms and the strong ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`, because the head moves on screen, it does not enter or leave. Reduced motion swaps the two states with no movement. `animate` reviews the timing in Stage 5.
14. **No smooth scrolling. Decided 10/15/2026.** `scroll-behavior: smooth` on `html` made Chrome ignore `scroll-padding-top` when keyboard focus scrolled the page, so a tabbed-to form field landed under the sticky header (WCAG 2.4.11). The skip link is the only in-page jump, so smooth scrolling gave almost nothing. `animate` may propose it again in Stage 5 only if `e2e/focus-ring.spec.ts` still passes.
15. **Reduced motion is gentler, not zero, in the chrome.** The phone menu keeps a 150ms fade and drops its slide. The header head stays tucked, so it never jumps on scroll. The phone event bar rises in 250ms after a 150ms delay (it was 0.8s after 1.1s, which hid the main action for almost 2 seconds).
16. **Home motion, added in the Home PR (10/15/2026), revised after `/review-animations`.** **Odometer (revised 10/15/2026, Waskar):** the live numbers in the band and in the hero stat line roll in like an odometer every time each comes a quarter into view: on load, on a refresh, and again after it scrolls fully out of view and back (replays are shorter: a 700ms roll, and the labels stay in place) (the reset happens only while it is fully off screen, so no number visibly drops to 0). Each band stat's ink rule draws down (300ms), its digits roll up (1100ms, `cubic-bezier(0.22, 1, 0.36, 1)`, 60ms between columns; at most 9 cells of travel, so a digit moves under one cell per frame and stays readable), then its label and note rise in. Stats that arrive together stagger 80ms. The hero stat line waits until 1s after navigation start, so it plays after the hero headline and tagline entrances, not with them. A parser-blocking `public/js/odo-arm.js` hides the stats before paint, so a real number never flashes before it rolls; if `home.js` has not started within 3s, it shows them as they are. The rolling digits are an `aria-hidden` overlay over the real number, which turns transparent but keeps its layout, so nothing shifts; the overlay is removed when the last digit's transition reports its end (a timer is only a fallback), so a late start on a busy page never cuts the roll short. Only transform and opacity move. Reduced motion: no roll; the stat fades in at its real value, once, with no replay. Screen readers always get the real value. The numbers have no entrance rise: it played at load, off screen, unseen. The hero shows one hero-eligible gallery photo picked at random per visit by a small parser-blocking script right after the figure (`/js/hero-photo.js`, built from the gallery by `src/pages/js/hero-photo.js.ts`, so it reads no image URL from the page): the `<img>` has no `src` until it runs, so the browser loads one photo and paints it once, and a `<noscript>` copy keeps the default. No timed rotation: that would be a second loop (rule 1) and would need a pause control (WCAG 2.2.2). Scripts are served files because the CSP blocks the small scripts Astro inlines. Guarded by `e2e/home.spec.ts`.

## Known tensions

Real conflicts between the current build and the tooling now installed. Each needs a decision before enforcement is switched on.

1. ~~**`.gradient-text` will trip the detector.**~~ **Resolved 10/15/2026: deleted** in the foundation PR. It was defined and never used.
2. ~~**Google Fonts are loaded remotely.**~~ **Resolved: all three faces are self-hosted** from `@fontsource` (`src/layouts/BaseLayout.astro`), so fonts and Alpine.js now share one supply-chain posture.
3. **`docs/design-system.md` says all pages use the default OG banner.** If per-page OG images are ever added, that doc and this one both need updating — it is the most likely drift point in the design docs.
4. ~~**The gallery collection is empty.**~~ **Resolved: `src/content/gallery/` now holds 12 cleared PATCH 002 and PATCH 003 photos** (checked 10/15/2026). Rung 3 can render. The redesign fills every photo slot from this collection. **The absent-by-default pattern stays:** a `[PHOTO]` slot in the mockup renders only when a real gallery entry backs it, and it disappears otherwise. The Home hero takes `patch-003-projection-wall`.
5. **`src/content/projects/` holds no published projects.** Its one file, `_example-project.md`, is a contributor template; the leading underscore keeps it out of the build (10/11/2026). The redesign mockup lists nine projects (Website, projectionMapper, Community Handbook, djVisualizer, owlhacks-timer, locked-groove, door-checkin, discord-task-bot, Shopping Debate). **Those nine ship as nine collection files in their own content PR**, with each fact checked against its repo. They are never hard-coded into the page, because contributors add projects by adding files.
6. ~~**Playable proof introduces a gesture layer this system does not have.**~~ **Resolved 08/09/2026: no spring layer.** Operable objects stay inside CSS, per the constraint above. `.pcv-enter-*` remains the only motion vocabulary. Revisit only if a real object needs drag or throw, and revisit through `animate`.
7. ~~**LabTrack's 8s cycle is near the frequency `apple-design` §14 warns about.**~~ **Resolved 10/16/2026: LabTrack is retired.** The night timeline replaces it and does not loop.
8. **Stoop is a line, not a program card (Waskar, 10/16/2026).** Stoop is a social mixer. Home and About show four program cards (PATCH, Lab, Community projects, Career Support) and one line under them: "Also on the calendar: Stoop, our social mixer." Career Support is coming soon (Waskar, 10/16/2026: "we are building towards it"), so its card has a dashed outline, a "Coming soon" tag, and no link.
9. **The Resources hero is White.** A white hero on a white page loses the "hero color rotates" signal. Its ink outline and the yellow band below it must carry the edge. Stage 6 critique checks whether this works.
10. **`company/brand/COLOR-TOKENS.md` still cites Edition 1.0.** It sits outside this repo, so it is not a website task. Report it to the brand team.
11. **A block comment marked `DRAFT — needs Waskar's review before shipping` is live in production.** `src/pages/about.astro:50-55`, wrapping the founder's note. **Resolved 08/09/2026: Waskar is being interviewed and the note will be rewritten in his own words** — under the evidence contract it becomes the spine of About, so it is the one piece of prose on the site that has to be earned rather than drafted.
12. **The hanging header mark breaks the Book's clear-space rule, and needs Diego's approval.** §07 asks for clear space equal to the mascot's body height on every side. At the top of the page the head hangs over the bar edge, which breaks that on purpose. Under Addendum 01 this is a Tier 2 request for the Brand Steward. The tucked state is the closest any header can come to the rule. **The head image itself (`public/images/pigeon-head-mark-160.webp`) is not yet in the brand asset library**, and the Addendum says the mark is "pulled from the asset library, never rebuilt or traced". Waskar supplied it on 10/15/2026; its source is still to be confirmed and filed. `ASSET-SPECS.md` lists a "pigeon-head sheet" as still needed.
13. **The header and footer use the official wordmark, not the mockup's typed name.** Decided 10/15/2026. Diego's mockup typed "PhilaCon Valley" in Baloo 2. Book §07 says the mark is "pulled from the asset library, never rebuilt", so both now use `philacon-wordmark-horizontal.svg` unchanged. **The wordmark's pink is `#FF66A8`, which is not an Edition 1.2 color** (Hot Pink is `#EA71AC`). The logo library snapped it to the older brand pink on 08/11/2026. Ask Diego whether the file should move to `#EA71AC`.
14. **The second button is a white sticker. Decided 10/15/2026.** Book p14 lists "Hot Pink or Golden Yellow fill" for buttons. A pair of actions needs a second, quieter button; the old flat outline style had no fill and no shadow, so it broke both the fill and the shadow rule and looked unfinished next to its partner. The mockup's answer is a white fill with the ink outline and shadow. White is the Book's light neutral, but it is not in the button-fill list. **Ask Diego to confirm White as the second-button fill.**
15. ~~**ClosingFlock carries two brand elements.**~~ **Resolved 10/15/2026 in the Home PR, then revised the same day.** First pass: type only. The lettered sunset logo, a large pigeon head, and a generic block skyline were each tried and removed. **Revision (Waskar, matching the mockup):** the mockup layout with the sunset logo art as a die-cut sticker (white cut line, a tilt, the hard ink shadow) in place of the mockup's circle badge, its lettering removed so the wordmark does not repeat above the footer. The letters are separate shapes in the source file, and only those shapes were dropped, so the art itself is unchanged (`public/images/pigeon-keyboard-skyline-*.webp`). **Second revision (Waskar):** the background is the brand skyline illustration, cropped below its lettering and its small pigeon, as one image at full width, so a few large buildings fill the bottom of the section. A smaller zoom was tried: the drawing is one portrait image, so filling a wide screen needed a mirrored copy, and the join showed (a building joined to its own mirror image). **Ask the illustrator for a wide version of the skyline drawing** to allow a smaller zoom with no seam. The text sits on the art's own sky, color `#58B2F7` sampled from the art; ink on it measures 7.56:1. The generic block skyline stays out. **For Diego:** removing the lettering is an edit to a library mark; the Book says marks are "pulled from the asset library, never rebuilt." Approve it, or add a lettering-free version of the art to the library. Also approve the skyline background: it is an illustration, not a flat Sky Blue field, but its sky reads as blue, and the Book says Sky Blue is never a background. Its source file (`10FE2827-….png`, from Waskar) is not in the asset library yet.
16. **Diego's crew photo does not show his face clearly. Approved 10/19/2026.** The evidence contract asks for "real photographs of real faces." Diego chose a candid shot of himself painting a mural, and the team approved it at the 10/19 sync. It is a real photo of a real person at work, so it meets the documentary rung, and the face rule bends for it. Do not flag it in a review. The crew grid shows every photo square and anchored to the top (crew redesign, 10/23/2026), which keeps his head in frame; keep that anchor if the crop changes.
17. **The partner grid can show one card in a wide row. Decided 10/23/2026.** With only Pennovation Works approved, the About partner section is one card and empty space. No filler card or placeholder logo fills the gap, because placeholders never ship (see "The 1.2 redesign"). The grid fills as partners say yes. Coded by: is next, after its Dec 5 workshop.

## The 1.2 redesign

**Decided 10/15/2026.** The site is rebuilt toward a 9-page redesign mockup (a Claude Design export, kept outside the repo) that follows Edition 1.2. The mockup is a target for layout and composition. It is not a source of token values: values come from the Book, per the note at the top of this file.

**Rollout order.** Each step is its own PR, so a bisect can tell token churn from page churn.

1. **Foundation.** Edition 1.2 tokens in `tailwind.config.mjs`, the re-tuned type scale, `Button`, `.card`, the single focus ring, `Header`, `Footer`, the closing pigeon section, and `docs/design-system.md` updated in the same PR. Delete `.gradient-text` here (tension 1).
2. **Content.** The nine project files (tension 5). No visual change.
3. **Pages, one PR each.** Home first, because it is the proof the system works (**built 10/15/2026** on branch `home/redesign`). The Home PR moves the animated LabTrack to Events (motion rule 1) and adds the "everything we do" section. Home keeps a static "How a Lab night works" section, placed after the programs so a visitor first sees several kinds of nights (Waskar, 10/15/2026, answering Diego's one-night concern). Then About (**built 10/16/2026** on branch `about/redesign`, stacked on `home/redesign`: Waskar's story in his own first-person words in the mockup layout, his real headshot, the six values on ink, the shared four programs, and "Join 493 of us" from the same member count as Home), then Events (**built 10/16/2026** on branch `events/redesign`, stacked on `about/redesign`: the mockup layout, the next real Luma event beside the live calendar, the shared program cards all white on yellow, a first-time guide with four points rewritten to match the real night (no night timeline: the mockup has none on Events, so only About shows it), recap cards read from `src/content/events`, and its own closing copy; LabTrack retired), then Projects (**built 10/16/2026** on branch `projects/redesign`, stacked on `events/redesign`: the mockup layout in the nav's page order; the repo list and count live from the GitHub org with a saved copy (`src/lib/projects.ts`, `src/data/projects-snapshot.json`), card copy in `src/data/projects.ts`, each card's open good-first-issue count, and a filled card meaning "ready for a newcomer"; the hero says "Every community project is open source", because client work is private), then Arcade (**built 10/16/2026** on branch `arcade/redesign`, stacked on `projects/redesign`: the games on ink as white cards with their real screenshots, each card's title and description from its game file, chips from game data ("Desktop only", "Demo · No score") or the game's own `tag`, a short link name per the 10/2026 polish audit, and the old ArcadeCabinet retired with its motion kept), then Resources (**built 10/17/2026** on branch `resources/redesign`, stacked on `arcade/redesign`: the mockup layout, each card with its guide file's own copy, a filter only when it has two or more choices, card titles as h2 per the 10/2026 polish audit, and "Contribute a resource" linked to the contribution guide), then Join (**built 10/17/2026** on branch `join/redesign`, stacked on `resources/redesign`: the headline "You already belong here." (the handbook's Belonging value; the mockup's line is About's closing), the real Discord server with its live count, a role ladder of only the roles with a written meaning (Neighbor, Builder, Voice), the six first-PR steps as a grid of cards from `src/data/first-pr.ts`, and three code-of-conduct values. The grid replaced the interactive stepper, so the walkthrough is no longer a rung-1 playable object; the page's strongest proof is now the live Discord count, rung 2), then Support (**built 10/17/2026** on branch `support/redesign`, stacked on `join/redesign`: the mockup's copy, every claim confirmed by Waskar (paid venues, hardware handed out at nights, sponsors thanked in the room), Open Collective live with a public budget, and "Pennovation Center" as the building's name), then Contact (**built 10/17/2026** on branch `contact/redesign`, stacked on `support/redesign`: the same working form in the mockup layout, the confirmed 24-to-48-hour reply line, a native `<details>` FAQ whose Slack answer matches /join, and ClosingFlock's event-aware default button). That completes the nine mockup pages. **Redesign PRs merged into the `redesign` branch, not `main`** (Waskar, 10/16/2026), because `main` is production. One PR (#213) moved `redesign` to `main` on launch day, 10/19/2026, and the `redesign` branch is gone. New work branches from `main`. Every page ends on the shared ClosingFlock, but with its own closing copy from the mockup: the headline goes in the default slot, plus a lede and two buttons (Waskar, 10/16/2026). Home keeps the motto; About uses "Show up before you feel ready." Home and About share the programs through `src/data/programs.ts` and `src/components/ProgramCards.astro`. **The Community Handbook is the one source of truth for the values (Waskar, 10/16/2026).** About reads `foundation/community-values.md` at build time (`src/lib/handbook.ts`) and shows every value in handbook order, name and first sentence, with links to the full values and the community guidelines. The site keeps no list of its own; a saved copy (`src/data/handbook-values-snapshot.json`) covers a failed fetch. The internal Brand Tone and Values file should become a voice guide that points to the handbook values (an org task outside this repo, for Diego).

**Rules for every page PR:**

- **Copy is decided per page, at that page's PR.** The mockup copy is a proposal. Waskar picks mockup copy or current copy for each page. The prose budget applies either way.
- **Site audit, 10/18/2026: one job per page, one home per block.** A clickthrough read the same things three times, so each repeated block has one home. The program cards live on **Events** (`ProgramCards.astro`). The night timeline lives on **Home**. The first-PR walkthrough lives on **Projects** (`FirstPrSteps.astro`, `#first-pr`; `public/js/first-pr-moved.js` forwards old `/join#first-pr` links). The motto closes **Home only**; every other closing passes its own headline and lede. Join is about the Discord and coming to a night. The member count is always labeled ("people on our calendar"), because it is the Luma total and Join shows the Discord count. Home and Support show real room photos (`getRoomPhotos`, `PhotoGrid.astro`), and every gallery photo needs its own caption (the schema requires it). With no night posted, Events opens on Recent nights. **Volume:** each page keeps one section heading at full h2 size, its loudest moment; the rest take `.heading-quiet`, and page closings are one step below Home's motto. `e2e/site-audit.spec.ts` enforces the one-home rules.
- **Claims confirmed 10/15/2026, and safe to ship:** the Lab night timeline (**corrected 10/16/2026 against every past Luma event:** doors at 6:00, kickoff at 6:30, build at 7:15, showcase at 8:15, and you leave at 9:00 with something you built; `src/data/lab-night.ts`. The earlier "doors at 6:30", "two others join you" and "first pull request merged and live" had no Luma support and are gone), "Free. Forever.", agency fees keeping programs free, Stoop as a real social mixer (10/15/2026; shown as a line, not a program, 10/16/2026), and Career Support as coming soon, not running (10/16/2026). Any other new factual claim needs a yes before it ships.
- **Placeholders never ship.** Each `[PHOTO]`, `[MASCOT]`, `[SCREENSHOT]`, `[DATE]`, and `[VENUE]` slot maps to a real source: the gallery collection, `public/images/`, `public/images/arcade/`, or build-time Luma data. With no source, the slot is absent.
- **Live numbers stay live.** The mockup hard-codes 493 / 15 / 9. The build reads them from `src/config.ts` and `src/lib/community.ts`, and it tolerates each one being absent.
- **Exact-match sections.** When Waskar asks for a section to match the mockup exactly, the mockup wins over the craft floor's no-label rule. On Home (10/15/2026) this covers the small labels above the headings and the 01-04 numbers on "Four ways in". Grey text stays out: the mockup's `#3A3A3A` ships as ink at 85%.
- **Keep what works.** Routes, `data-testid` selectors, the Alpine.js mobile menu (the mockup's sideways-scrolling nav is not adopted), the Formspree form, and the CSP stay unchanged.

## How to change this system

| Change                                     | Route                                                                      |
| ------------------------------------------ | -------------------------------------------------------------------------- |
| A token value                              | `tailwind.config.mjs`, then update `docs/design-system.md`                 |
| The type scale                             | `src/styles/global.css` `@layer base`, then update this file               |
| Motion                                     | `animate` skill; obey the two-family rule above                            |
| A page's hero color                        | Product decision — update `docs/design-system.md` hero table               |
| Adding page copy                           | Check the prose budget first. Over budget, something is cut, not appended. |
| A new operable object                      | Obey the four constraints above; motion through `animate`                  |
| The visual thesis or the evidence contract | Not a styling change. Re-run `/design-team doc`.                           |

Enforcement: `$impeccable hooks on` wires mechanical checks; `$impeccable doctor` reports drift between these docs and the code. Confirmed-intentional findings become exceptions via `hook-admin.mjs`, never by hand.
