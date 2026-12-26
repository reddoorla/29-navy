# Deviations / masks / floors ledger

Append-only, and written at the moment a decision is made — not reconstructed at
the end of a round, when the reason has already been lost. An entry is never
edited to be right: a later entry corrects an earlier one and says which.

Every entry in `matching/floors.mjs` and `matching/census-deviations.mjs`, and
every mask in `matching/harness.json`, needs a line here. Without one the gate
has been quietly widened and nothing records who widened it, or why.

- [deviation | floor | mask | a11y] `<region or selector>` — what differs, why
  it is accepted, and the evidence: a spec citation, a census row, a gate run.

## Phase 0 — reference defects (2026-09-09)

Four things the live reference does that the rebuild must NOT reproduce. Each
was read out of the captured HTML in `matching/spec/index.html`, not inferred.

- [deviation] Floor-plan modals — all four "Download a PDF of this floor" links
  point at `https://29navy.com/pdf/file{1,2,3,4}.pdf` (one occurrence each in
  the capture), and all four return 404 with the same 906-byte Webflow
  not-found page from the apex, from `www`, and over `http`. A control request
  to `https://29navy.com/` in the same run answered 200/21156, so the site is
  up and it is the files that are gone. The download is broken on the client's
  live site today. The PDFs are a client deliverable; capture cannot recover
  them and they must never be redrawn. Tracked as reddoorla/29-navy#8.
- [deviation] Contact/cable-tv phone link — `href="https://(310) 393-9653"`.
  An https URL whose authority is a phone number: it resolves to nothing. The
  rebuild ships `tel:+13103939653`.
- [deviation] Email link — `href="mailto:29navy@worthe.com&zwj;"`, with a
  trailing ZERO WIDTH JOINER inside the address. Confirmed by hexdump: the
  bytes after `...worthe.com` are `e2 80 8d`, then the closing quote. The
  rebuild ships the address without it.
- [a11y] All 23 `<img>` elements on the reference carry `alt=""` — 23 of 23
  empty, none with text, none missing the attribute. The rebuild authors real
  alt text, so `text-diff`'s alt census will show residual rows in the
  candidate direction on every image. Pre-declared as artifact class 4
  ("deliberate a11y additions") — one row each, not a defect.

## Phase 0 — calibration complete (2026-09-09)

- Matrix **1440 / 991 / 767 / 390**, derived from the three site-authored
  `@media` blocks in the captured stylesheet (`:3116`, `:3218`, `:3396`) out of
  twelve total. The `(min-width: 768px)` block at `:1632` is Webflow's
  `.w-lightbox-content` rule and is NOT a site breakpoint. The recipe's seeded
  `1440 / 834 / 390` would have missed two whole bands.
- Root font-size **16px at every viewport** — no ladder. Two `html` rules exist
  (`:1-5`, `:218-220`) and neither sets `font-size`, so px values in this
  stylesheet are literal and matched values need no rem arithmetic.
- **Fonts census is NOT what the plan predicted, and the plan was wrong rather
  than the site.** Only `Fa solid 900` reports `document.fonts.check` true.
  `Fa 400` and `Fa brands 400` report false — correctly: both appear ONLY inside
  their own `@font-face` blocks, and of 190 elements on the live page, 0 compute
  to either (`FontFaceSet` status `unloaded`). A browser does not fetch a
  webfont nothing renders in. Do not read those two as a missing face; the
  silent-synthesis risk cannot arise for a family no element uses. No kit, no
  licensing block.
- Reference captured: 90 files, 13,667,608 bytes, every one 200. Manifest with
  sha256 per file in `matching/CAPTURE.md` (tracked); the bytes are in
  git-ignored `matching/spec/` and exist **only on this machine**. Committing
  them, or serving them as a local reference, is the follow-up issue
  (`match-harness: captured-reference mode`).
- [ACK-REQUIRED at cutover] `selfHosts` lists only `29-navy.netlify.app`.
  `29navy.com` and `www.29navy.com` serve the REFERENCE today and must be added
  to `selfHosts` the moment DNS moves — otherwise the preflight passes while
  comparing our build with itself, which is exactly what happened to Beachfront
  and went unnoticed in three separate tools for a month.
- Composite region declared: sections 1–3 (hero + mobile-location + Location
  band) share the `Creative Lofts` region, because every candidate anchor for
  the Location band collides with a navbar link earlier in document order.
  `TOTALS.home = 20` (4 anchors + 1 region, times 4 viewports), checked against
  the formula rather than eyeballed.
- **The floor section's first panel is visible at rest.** `._1st-floor-modal` is
  `display: flex`, in flow, 1174×750 at (246, 1908); its three siblings are
  `display: none` at 0×0. Nine modals are hidden, not ten. A rebuild that hid
  all four by default would be ~750px shorter than the reference and would blow
  `maxHeightDelta` 0.05 for the whole page.
- [BLOCKED-ON-TOOLING] `matching/gate.sh` prints `ALL DONE` and exits **0** even
  when every `page-diff` in the table failed — `:120` echoes `$?` and discards
  it, and the only non-zero paths are the two preflight exits and the
  missing-SPEC branch. Measured here: `home exit=1`, no `report.json` written,
  `gate exit=0`. `next.mjs` catches TOTAL failure (exit 2, no parseable run) but
  not partial: its denominator is summed over the pages that produced a report,
  so a page that crashed leaves the score entirely. **Do not read a Phase 2
  score from this gate until reddoorla/reddoor-maintenance#744 lands.** Both
  files are recipe-owned, so the fix is made in `beachfront-dentistry` and
  regenerated.
- **The gate renders the reference WITH JavaScript, so the slider dot-nav is
  real and the rebuild server-renders six dots.** Raised as an open question by
  the hero build: `.slide-nav` is EMPTY in the captured static HTML
  (`matching/spec/index.html`), and Webflow's slider JS builds six
  `.w-slider-dot` children into it at runtime. Whether to reproduce them turns
  entirely on whether the gate runs scripts — six extra circles if not.
  **Settled from the tool, not from taste:** the matching-a-page skill's
  `lib/capture.mjs:39-45` creates its browser context with only `viewport`,
  `deviceScaleFactor` and `reducedMotion`; `javaScriptEnabled` is never set, so
  Playwright's default `true` stands, and it then waits for `load` plus a settle
  timeout. The reference the gate photographs therefore HAS six 14×14 dots in a
  40px strip (css:1222, :1257-1266) — so the candidate must too. Server-rendering
  them also satisfies the repo's no-JS rule, which a JS-built nav would not.
  Note for later: the same context sets `reducedMotion: "reduce"`, which is the
  trap CLAUDE.md records under "check what the shared harness forces" — any
  Phase 5 assertion about slider motion must account for it rather than assume
  animations run.
- Deviation, deliberate: the contact block's phone and email links are
  CORRECTED, not reproduced. The reference ships `href="https://(310) 393-9653"`
  — a malformed URL, and a number that disagrees with the `(310) 393-9657` it
  displays — plus a mailto carrying a stray zero-width character. The rebuild
  emits a well-formed `tel:` and a clean `mailto:`. Reproducing a broken link
  to match a reference is not fidelity, and neither is measurable by the gate.
- Deviation, pre-declared as artifact class 4: the reference ships `alt=""` on
  all 23 images; the rebuild authors real alt text. One residual `text-diff` row
  per image, in the candidate direction, is expected and is not a defect.
- **[OPERATOR DECISION NEEDED — novel floor] `Creative Lofts` cannot be matched
  while page-diff photographs a moving carousel.** The rebuild is not wrong; the
  measurement is. Evidence, in the order it was gathered:
  - Every element in the region matches EXACTLY at 1440 — logo block 213×243
    @(1087,396), logo image 143×147 @(1122,396), tagline 213×86 @(1087,554) at
    32px, dot nav 1440×40 @(0,928), left arrow 80×900 @(0,68), and the Location
    band's `<h1>` 1420×44 @(20,988). `heightDeltaFraction` is **0.0%** at all
    four viewports. Nothing about the geometry is off.
  - The slide photographs are byte-identical: the browser downloads
    `614de02ec8febc5e1427ffc8_gallery_roof1.jpg` as sha256 `b68497a0f75b8ed7`,
    and that is the file shipped under `static/29navy/assets/`.
  - The reference is deterministic against ITSELF: page-diff with the reference
    as both `--ref` and `--cand` returns 0.0% mismatch and ΔE 0.0 on every
    region, so the capture is reproducible.
  - The cause is timing. `lib/capture.mjs:33` settles 2200ms, then takes a
    fullPage screenshot which measures **601ms** on this 4174px page. The
    reference's slider carries `data-delay="3000"`; measured, its dot nav reads
    `*.....` at t=2200ms and `.*....` at t=2801ms. The screenshot spans the
    advance. This rebuild renders frame 0 only, by design.
  - Proved by varying only the reference's settle, hero element vs hero element:
    **600ms → 0.1% differ. 1500ms → 0.1%. 2800ms → 36.3%.** The build is right;
    it is being photographed against a different frame.
  - `--neutralize-media` does NOT help (still 35.1%): it freezes `<video>`, and
    this is a JS-driven CSS transform. `reducedMotion: "reduce"` is set on the
    context and Webflow does not honour it for slider autoplay.

  Four ways out, none of which an implementer should pick alone: declare
  `Creative Lofts` a floor and record the ΔE; implement the autoplay and accept
  that two independently-started timers will drift; teach the harness to freeze
  CSS/JS animation the way it already freezes video (the real fix, and not this
  repo's to make); or lower the settle below the first advance, which is a
  fleet-wide change to someone else's tool. **Presented, not decided.**

## 2026-09-10 — Phase 5: the slider moves, and two deviations it forced

### `Creative Lofts` stays a floor, and the motion did not change that

Recorded against the entry above, which offered four ways out. Two of them have
now happened and the number did not move: the harness learned to freeze
animation (reddoorla/claude-skills#3) and this rebuild implements the autoplay.
Gate before **16/20**, gate after **16/20** — `Creative Lofts` fails at 34.1–37.9%
across all four viewports, within a point of where it was.

That is the expected result, not a disappointment, and it narrows the diagnosis
usefully. The freeze pins looping **CSS** animations to a known phase. A Webflow
slider advancing on `setInterval` is not a CSS animation, `getAnimations()`
cannot see it, and freezing stops it moving without making two captures agree on
_where_ it stopped. Both sides now move; both are photographed at an
independently-chosen slide.

The remaining fix is a faked page clock, and the findings from attempting it are
on reddoorla/claude-skills#2 — `install()` alone keeps ticking with real time so
`runFor` double-counts, and pausing the clock either side of `goto()` hangs
navigation. Until that lands, this region is a **declared floor**: the build is
right and the instrument cannot photograph it.

### The dot nav is indicators, not controls (accessibility vs the reference)

The reference's runtime DOM gives every `.w-slider-dot` `role="button"`,
`tabindex="0"`, `aria-label="Show slide N of 6"` and `aria-pressed`, and they are
clickable. Reproducing that **fails this repo's axe gate**: `target-size`, WCAG
2.2 AA 2.5.8, serious, six nodes. The dots are `1em` = 14px with `margin: 0 3px`
(ref css:1262) — 14px targets on a 20px pitch, where the rule wants 24 of either
the size or the spacing. Neither exemption can be met without moving pixels the
geometry gate measures, so the reference cannot pass this rule as drawn.

Resolved by leaving the dots as visual indicators and putting the interaction on
the arrows, which are large enough and carry the reference's own runtime
`role`/`tabindex`/`aria-label`/`aria-controls`. Left and Right arrow keys work
anywhere inside the carousel, because without the dots the only way to reach
slide 5 by keyboard would be four activations of one arrow.

**What it costs:** click-a-dot-to-jump. A sighted mouse user loses an affordance
the reference has. **Reversing it** means either accepting an axe failure or
redrawing the dot nav at 24px, which the gate would see. Operator's call.

### The off-screen slide arrangement differs, invisibly

> Superseded by 2026-09-11 — Phase 7: the arrangement was not off-screen,
> and not invisible.

The reference moves by giving every `.w-slide` the same inline
`transform: translateX(-index × width)`, and at the wrap hands the outgoing slide
a one-off `-n × width` so it exits left while slide 1 enters from the right —
measured at 1440, in slide-widths:

    on slide 6   -5 -4 -3 -2 -1  0
    after wrap    0  1  2  3  4 -1

so its off-screen arrangement depends on history. This rebuild keeps a per-slide
offset instead — the standard carousel form — which reaches the same visible
result by a different internal route. `.w-slider-mask` is `overflow: hidden`
(ref css:1198), so every position outside [0, 1) slide-widths is clipped and
cannot differ on screen. Measured cadence: reference advances every **3011ms**,
this build every **3012ms**.

## Phase 6 — the hero region was never a geometry failure (2026-09-11)

`Creative Lofts` failed 34.1–37.9% at all four viewports across Phases 2–5 and
was on its way to being declared a floor. It was neither a floor nor geometry.

**Cause.** `lib/capture.mjs:42` sets `reducedMotion: "reduce"` on every capture,
on both pages. This rebuild's hero honours that
(`NavyHeroSlider/index.svelte:125`) and does not autoplay; Webflow's slider
ignores the media query and keeps advancing on recursive `setTimeout`. So the
gate photographed **this build on slide 1 and the reference on slide 5 of 6** —
`gallery_roof1.jpg` against `gallery_29navy_interior.jpg`, per the slide order in
ref css (`.slide-6` … `.slide-5`). Both sides were cut at y=68 by the same
anchor, `heightDeltaFraction` was exactly **0**, and every pixel of the Location
band below it already matched. Real arithmetic on different content, which is
indistinguishable from a rendering defect until you look at the crop.

**Not fixed by** removing the reduced-motion check. That trades an accessibility
behaviour for a number, and the reference's failure to implement it is not a
reason to match it.

**Fixed by** `pinState` — a new `capturePage`/`page-diff` option carrying one JS
snippet that is applied to BOTH pages from a single option object, so it cannot
move one side without moving the other by the same rule. This page pins with
`document.querySelectorAll('.w-slider-nav').forEach(n => n.querySelector('.w-slider-dot')?.click())`,
which both sides answer structurally: the reference's dots are built by Webflow's
JS at runtime, this build renders the same `.w-slider-dot` elements at
`NavyHeroSlider/index.svelte:331`. It runs twice, before and after the freeze,
because a slider driven through its own UI needs live timers to get to slide 1
while a timer-written widget walks straight back out of the state it was put in
(measured on the skill's own fixture: pinned to 0, read back at 85).

**This is not a mask and not a threshold change.** The threshold is still 0.1,
no region is excluded, and the pin is printed by `gate.sh` and by page-diff's own
header and recorded as `meta.pinState` in `report.json` — an undisclosed pin
would be a mask wearing a different hat. It makes the region _more_ measurable,
not less: at slide parity a real hero defect now shows, where before the region
was pure noise.

**Result:** `Creative Lofts` 0.0% at all four viewports; **20/20**, zero floors,
zero masks.

### Correction to earlier notes

Phase 5 recorded the cause as "the freeze pins looping CSS animations, and a
`setInterval` carousel is not one." Both halves were wrong. The reference bundle
contains **zero** `setInterval` calls — it autoplays on recursive `setTimeout`
(12 uses in the site bundle, 8 more in jQuery) — and the operative difference was
never the freeze's reach but the capture's own forced `reducedMotion`, which the
two implementations answer differently. The Phase 5 entry stands as written.

## Phase 7 — the slider was empty most of the time, and this file said it could not be (2026-09-11)

Reported by the operator: "slider is in a rough state right now, most of the
time it's just grey." Reproduced on production before changing anything —
**14 of 21 one-second samples had no slide at the mask's left edge at all**, and
the grey is `.slider`'s own `rgb(221, 221, 221)` showing through an empty mask.
Every image decoded; no request failed.

**Cause.** `.w-slide` is `display: inline-block` (measured on the reference), so
slide _i_ already sits at _i_ slide-widths from inline flow alone. `translateX`
adds to that position rather than replacing it, and `slideStyle` wrote
`translateX(offset * 100%)` as though it were absolute. Rendered position was
therefore `i + offset`. Measured in production, at rest:

    positions   0  2  4  6  8  10      <- two slide-widths apart
    after one step
               -1  1  3  5  7   9      <- NOTHING at 0

**Fixed** by subtracting the flow position — `translateX((offset - i) * 100%)`.
One subtraction.

### The correction this file owes

The entry above, _"The off-screen slide arrangement differs, invisibly"_, argued
that because `.w-slider-mask` is `overflow: hidden` (ref css:1198), "every
position outside [0, 1) slide-widths is clipped and cannot differ on screen." The
reasoning was sound and the premise was false: the positions were not merely
arranged differently off-screen, the **on-screen slot was empty**. A clipped
region cannot hide a slide that is not there.

Worse, the deviation was never real. With the subtraction in place this build
now reproduces the reference exactly, and the reference's own behaviour —
measured on the live site, which is what should have happened when that entry
was written — is:

    at rest        all six slides carry translateX(0px); flow does the work
    away from wrap all six share ONE transform value (-0.30, -1.33, -2.37 …)
    at the wrap    the wrapping slide takes a one-off value, the other five share

`(offset - i)` produces precisely that: `0,0,0,0,0,0` at rest, one shared value
away from a wrap, and `4,-2,-2,-2,-2,-2` at the wrap. **What was declared a
deviation was a defect**, and declaring it removed the pressure to check it
against the source. Rule 1 exists for this: the entry cited ref css:1198 for the
clipping and cited nothing for the arrangement, because nothing had been measured.

**The gate could not have caught it.** It photographs one settled frame, and at
rest slide 0 sits at `0 + 0 = 0` either way — correct by coincidence. All four
`Creative Lofts` regions read 0.0% before and after this fix. A carousel's defect
lives in the frames between the ones anyone photographed, and `pinState` (Phase 6) deliberately pins to the one frame where this bug is invisible.

## Phase 8 — autoplay restarts on interaction, which the reference does not (2026-09-11)

**Deviation, at the operator's request.** User navigation (arrows, Left/Right
keys, swipe) now restarts the full 3000ms delay. The reference does not.

Measured on the live site rather than assumed, because the existing note in
`NavyHeroSlider/index.svelte` said only that clicking "does NOT stop" autoplay,
which is a different claim from whether it re-phases:

    2192ms  autoplay settles on slide 2
    4235ms  CLICK right-arrow
    5201ms  settles on slide 4   (+966ms)
    8211ms  settles on slide 5   (+3010ms)
    11222ms settles on slide 6   (+3011ms)

The ticks hold a flat ~3010ms cadence straight through the click — 5201, 8211
and 11222 all sit on the phase established at 2192. So the reference lets a
scheduled tick land under a second after a click and jump again unasked, which
is the behaviour the operator reported.

Implemented with the `autoplayEpoch` mechanism already in
`$lib/components/Slider.svelte` rather than a new one, so the two carousels in
this repo do not answer the same question two ways. Only user-initiated moves
re-key; routing the interval through the same path would rebuild it on every
tick, and there is a test for that.

**Moves no pixels.** The gate photographs one settled frame with the carousel
pinned to slide 1; timer phase is not observable in it. 20/20 unchanged.

### The dot-nav decision, re-tested against the house solution

`$lib/components/Slider.svelte:310` renders each dot as `h-6 min-w-6` — a 24px
hit area with the visual dot styled separately inside. That is the standard
answer to WCAG 2.2 target-size and it was available all along; the Phase 5 entry
above reached its conclusion without checking it. Tested here properly:

    as shipped   target 14x14  visual 14x14  pitch 20px  row 114px  FAIL insufficient size
    padded       target 24x24  visual 14x14  pitch 20px  row 114px  FAIL partially obscured (20x24)

The technique preserves the geometry exactly — row width is identical at 114px,
so the gate would not see it — but on the reference's **20px pitch** adjacent
24px targets overlap, and axe fails 5 of the 6 on obscuring rather than on size.

So the earlier conclusion stands and its reason is now sharper: the blocker is
the pitch (`.w-slider-dot { margin: 0 3px }` on a 14px dot, ref css:1262), not
the size of the box. Passing requires the pitch itself to reach 24px, which
moves pixels the gate measures. **Still the operator's call**, unchanged.

## Phase 9 — the resident tiles get the hit area their hover already promises (2026-09-11)

**Deviation, at the operator's request:** "the whole box should be clickable, not
just the text."

**The reference has the same defect.** Every tile is
`div.div-block-9 > a.link-block-N.w-inline-block > div.text-block-8`. The eight
anchor classes get `text-decoration: none` and nothing else (ref css:2456, :2518,
:2618, :2678); their only box rule is `.w-inline-block { max-width: 100%;
display: inline-block }` (ref css:246-249). So the anchor's box IS the text's box
— measured against `matching/spec/index.html` in Chromium, **9.4% of the
460x124.8 tile for "Hungry?" at 1440, 34.5% at the widest** — while
`.div-block-9:hover` lights the WHOLE tile `#aa4133` (ref css:2363-2365). The
tile advertises a hit area it does not have. Inherited, not introduced.

**Not fixed by stretching the anchor.** 80 of the tile's 124.8px are its own
`padding-top/bottom: 40px` (ref css:2358-2359), and a flex ITEM cannot cover its
parent's padding — so `flex: 1; align-self: stretch` reaches 64% at best, and it
shifts glyphs **93.02px left at 1440** (`.text-block-8` is `text-align: left`,
ref css:2369) while shifting them **0.00px at 991/767/390** (ref css:3141-3143
flips it to `center`). A pixel regression that passes three of the gate's four
viewports is worse than no fix at all.

**Fixed** with a stretched-link `::after` on the eight tile anchors, plus
`position: relative` on `.div-block-9` (the containing block) and on
`.text-block-8` (so the label still paints above the overlay). An
absolutely-positioned generated box contributes nothing to flow, and `inset: 0`
resolves against `.div-block-9`'s **padding box** — the full 460x124.8 including
both 40px bands. `.link-block-9` and `.link-block-10` live inside popups and are
deliberately excluded; giving them an overlay would cover the popup body.

Measured on a production build, all four matrix viewports, every tile scrolled to
centre first (`scroll-behavior: smooth` at app.css:223 makes an unsettled
`scrollIntoView` report false misses — the first two runs did):

    corner+centre hit-test   ....A  ->  AAAAA   on all 8 tiles x 4 viewports
    anchor's own box         unchanged, still 6.1%-34.5% of the tile
    #Residents height        743.19px @1440/991, 1322.38px @767/390 — unchanged

Gate: **20/20**, `Paying rent online?` 0.0% at 1440/991/390 and 1.2% at 767
(unchanged — pre-existing).

### Modal work shipped alongside

- **Focus containment** now comes from `$lib/actions/trapFocus`, which was in the
  repo the whole time and handles the outro sequencing these 500ms fades need.
  The hand-rolled version moved focus in and never contained it: one Tab from the
  close control walked onto the page behind an opaque 100vw/100vh overlay.
- `aria-modal="true"` on all six dialogs — without it a screen reader keeps the
  background in the virtual buffer while Tab says otherwise.
- The six close controls are **real `<button>`s**. They were
  `<div role="button" tabindex="0">` with a hand-rolled handler that fired on
  Space **keydown**, where a real button fires on keyup — so pressing Space,
  changing your mind and moving off still closed the dialog. Eight `repo a11y`
  declarations zero the UA button box; no pixel moves.
- **Backdrop click closes**, matching `components/Modal.svelte:37-39`, with a
  test for the negative half (a click inside the panel must NOT close).
- **`aria-expanded` removed.** It was `openKey === modal` — keyed on the modal,
  not the trigger — and two triggers open `tv_internet`, so opening either
  announced both as expanded. `aria-haspopup="dialog"` carries the affordance.
- **Focus restore moved after the outro**, not 500ms before it.

### Checked and rejected, so the next session does not re-derive it

`NavyFloorPlans` hand-rolls exclusive disclosure that
`components/Accordion.svelte` provides via `allowMultiple={false}`. Reuse is
blocked: the gate diffs that subtree against transcribed Webflow DOM and the
component owns its own markup and `transition:slide`. The duplication is ~9 lines
of key handling. Left as is, deliberately.

## Phase 10 — the download link is removed, and the hover ink is ours (2026-09-12)

Two deviations decided in this round, one at the operator's instruction and one
found while verifying it. Both are recorded at the moment of the decision.

### [deviation] The floor-plan download affordance is not rendered

Phase 0 recorded, on 2026-09-09, that all four `https://29navy.com/pdf/file{1,2,3,4}.pdf`
links answer 404 from the apex, from `www` and over `http`, while a control
request to the site root answered 200/21156. **Re-checked 2026-09-12: still
404, all four.** The rebuild had been shipping the links anyway — the live
candidate served `href="https://29navy.com/pdf/file1.pdf"` and friends — so
every floor panel offered a button whose only outcome was a Webflow not-found
page on the client's own domain, under a page whose meta description advertises
"download a PDF of any floor". reddoorla/29-navy#8 asserted the opposite ("the
rebuild's floor-plan modals ship with the download link disabled rather than
pointing at a 404"); that was never true in code, and the issue is corrected
rather than quietly satisfied.

Removed: the `.link-block-14` / `.w-inline-block` anchor, its `._3` U+F15B glyph
child, and the `pdf_label` caption div that instructed the reader to press it.
An instruction to press a control that is not there is worse than neither.

**The `pdf` and `pdf_label` fields stay modelled and stay populated.** Restoring
is one block of markup when the client supplies the four real PDFs.

What went with it, and why the restore is not free:

- `@font-face "Fa solid 900"` (ref css:2049-2055) — the glyph was its only
  consumer. The woff2 is still at `static/29navy/fonts/`.
- `._3` (ref css:3048-3051), `._3:hover` (ref css:3055), `.link-block-14`
  (ref css:3059), and `._3 { margin-top: 20px }` inside the ≤991 block
  (ref css:3210).
- **`._3`'s 50px line-height was the second term in every panel's height, and
  ref css:3210 added 20px more at 991/767/390.** So this is a geometry change at
  all four breakpoints, not a cosmetic one. Gate re-run under tag `pdfremoval`.

### [deviation, a11y] The hovered penthouse tab gets its own ink

`.div-block-6:hover` takes `background-color: #ffffff7d` (ref css:2321). That
veil is 49% white; composited over the firebrick band behind it the computed
value is **#d49e97**, and the label the trigger carries is inherited white —
**2.30:1**, against the 4.5:1 WCAG 1.4.3 asks for 14px text. axe reports it
`serious`. Reproduced independently by compositing the two reference values in a
unit test, which lands on #d49e97 to the byte.

This is the reference's own defect, and it reaches exactly one of the four floor
triggers: `.div-block-6` is the only one whose label is live text. The other
three bake their label into a background PNG, where no contrast checker can see
it and the same failure may well be present.

**The background is left verbatim** — it is the hover affordance and the gate
measures those pixels. Only the ink moves, and it moves to `#050101`, which is
the reference's OWN hover ink for this component (ref css:3055, `._3:hover`),
not a value invented here. 2.30:1 → 9.04:1.

Tagged `repo a11y:` in the style block, following NavyResidentLinks' convention,
and the count of non-`ref css` declarations in this slice is pinned at 1 so a
second cannot arrive under cover of the category.

### Why neither was caught before

`tests/a11y/fixtures.spec.ts` audits `/dev/a11y-fixtures` and `/dev/animate-in`.
No Navy slice is mounted on either, so the a11y gate had never audited anything
this site ships (#24). Both defects also need an INTERACTION — a pointer on the
trigger, or a popup open over the link — so even auditing `/` at rest would have
missed both. `tests/a11y/home.spec.ts` now drives the real page: four
breakpoints at rest, every floor tab hovered and opened, every one of the seven
resident popups open, under `no-preference` so the timed fade path is the one
measured rather than the synchronous branch the shared config forces.

The `target-size` violation (the download icon squeezed to an 11.3×50px hit area
by the electricity and internet popups) was not fixed on its own terms — it went
away with the anchor. Recorded that way rather than claimed as a fix.

## Close-out — the reference no longer exists, and the harness stops at 16/20 (2026-09-17)

**Operator decision, 2026-09-17: close the matching programme out at 16/20.**
Recorded here at the moment it was made, per rule 5.

### What the score is at close

`node matching/next.mjs`:

```
SCORE 16/20 regions passing over 1 of 1 page(s)

  home      16/20

Operator-ACCEPTED failures (left failing on purpose):
  home @390  "Hover or click on a floor"
  home @767  "Hover or click on a floor"
  home @991  "Hover or click on a floor"
  home @1440 "Hover or click on a floor"

No open geometry failures. 0 declared floor(s) remain.
```

All four accepted failures are the same deviation at four breakpoints — the
floor-plan download affordance removed in Phase 10 above, pending the client
supplying the four real PDFs (reddoorla/29-navy#8). They are a content
dependency, not a geometry failure, and the restore path is written up there.

### Why the programme stops rather than finishing

`next.mjs` names Phases 5 (interaction states) and 6 (adversarial self-review)
as what remains. Both measure against a live reference, and **there is no longer
one.** `matching/harness.json` points `ref` at `https://www.29navy.com`; that
host now 301s to `29navy.com`, which is this repo's own build served from the
Netlify project's custom domain:

```
$ node -e "…checkRef()…"
REF = https://www.29navy.com
refMark = data-wf-site="61411d5add9b561004cfbf8b"
checkRef ok = false
why: GET https://www.29navy.com/ → HTTP 301, expected 200
```

**The fail-closed preflight did its job.** Three guards would each have caught
this independently — the redirect check, the absent `refMark`, and `candMark`
present in the reference body — so the gate refused rather than comparing the
build against itself and reporting a perfect score. That is the outcome Phase
0/1 built those guards for, and it is worth recording as the guard working, not
merely as the reference dying.

One gap in the guard set, inert here only because the redirect fires first:
`selfHosts` lists `29-navy.netlify.app` and **not** `29navy.com`, which is now
equally our own build. Anyone repointing `ref` at the apex would have the
`refMark` check alone between them and a self-comparison.

### What survives, and what it would take to revive this

The offline capture is intact under `matching/spec/` — `index.html`,
`29navy-8c2435.shared.46514381b.css` (61786 bytes), fonts, js and photo assets,
every one hashed in `matching/CAPTURE.md`. Reviving the gate means serving that
capture locally and repointing `ref` at it.

**That is not a small change, and the reason is the honest part.** A local
replay is a new reference, so it inherits none of the evidence the live one
carried: before any gate run against it could count, the replay itself would
have to be shown to render faithfully enough to measure geometry against — and
the `refMark` guard, which is what makes a reference trustworthy, would be
asserting on a file we serve ourselves. Whoever picks this up should budget the
replay-fidelity proof as the first task, not as a preliminary.

Tracked in reddoorla/29-navy#43.

### What this close-out does NOT assert

It does not assert the build matches the reference in the states Phase 5 would
have measured, or that Phase 6's adversarial review would have found nothing.
Those were not run. 16/20 is the score for what was measured, and the four
regions that were never going to pass are named above.

## Post-close — the hero slideshow's timing becomes the Reddoor site's (2026-09-17)

**The first change made after the reference died, and the first that cannot be
gate-checked at all.** Recorded here because the close-out entry above stops the
programme; it does not stop the site changing, and a deviation decided after the
ledger closes is exactly the one a later reader will not otherwise find.

### [deviation] Slide 500 → 1600ms, delay 3000 → 5000ms, curve `ease` → `ease-fast-slow`

**Client request, not a measurement.** Tim Holmes in `#worthe-web-maintenance`,
2026-09-17 20:00: _"On the homepage slideshow it'd be nice if the photos did a
nice slow ease-in at the end."_ Relayed with the instruction that the ease match
the Reddoor site.

The reference's slider element declares `data-duration="500"`,
`data-delay="3000"`, `data-easing="ease"` (`matching/spec/index.html`). **None
of the three still holds.**

**THE CURVE CHANGED TOO, and the first answer here had it wrong.** Recorded as
a correction rather than quietly fixed, because the wrong answer was the careful
one and the next person will reach for it too.

Reddoor has **two** curves:

- its Slideshow component eases with `cubic-bezier(0.25, 0.1, 0.25, 1)`
  (reddoor-website `src/lib/components/Slideshow/Slideshow.svelte:178`) — which
  IS the CSS keyword `ease`, the keyword the Webflow reference already
  specified here;
- its **house** curve is `--transition-fast-slow: cubic-bezier(0.5, 0, 0, 1)`,
  Tailwind key `fast-slow`, hence the class **`ease-fast-slow`**. Applied to
  `body` and to the photo blur-up, and read live off `:root` at reddoorla.com
  while writing this.

Matching slideshow-to-slideshow is the obvious careful move and lands on `ease`
— which this slice already had. That answer concluded "the curve did not need to
change", which was true of the component compared and false of the request. The
operator named `ease-fast-slow`, and that is what ships.

**The two are genuinely different shapes**, measured over 1600ms,
`translateX(0 → 1000px)`, sampled at identical clock positions:

| t (ms) | `ease` | `ease-fast-slow` |
| -----: | -----: | ---------------: |
|    200 |  136.9 |             29.4 |
|    400 |  408.5 |            224.6 |
|    800 |  802.4 |            850.8 |
|   1200 |  960.5 |            973.8 |
|   1500 |  997.8 |            998.6 |

`ease` leaves fast and settles; `fast-slow` barely moves for the first fifth
(29.4 against 136.9 at t=200), crosses over around 800ms, and settles longer.
Slow start, quick middle, long settle — which is why it reads as the Reddoor
house motion rather than as a generic browser default.

**The token was already in this repo.** `src/app.css:39` ships
`--transition-fast-slow: cubic-bezier(0.5, 0, 0, 1)`, inherited from the
reddoor-starter. The slice references `var(--transition-fast-slow)` rather than
re-typing the literal, so it cannot drift from the rest of the site — and the
unit test asserts the token spelling for the same reason, since a test pinning
the resolved value would pass through exactly the drift it exists to catch.
This is the reuse rule landing again: the answer was in `src/app.css` before any
of it was written.
**Both numbers move together, from one component.** `transitionMs = 1600`
(Slideshow.svelte:13) and `interval = 5000` (Slideshow.svelte:12). Holding the
reference's 3000ms delay while taking Reddoor's 1600ms slide would leave 1400ms
of stillness — the strip in motion 53% of the time, against the reference's 17%
and Reddoor's 32%. That is a cadence neither site has and nobody chose.

### What this deviation is NOT backed by

`bash matching/gate.sh` **cannot run**, at any tag, for any page. `29navy.com`
now serves this build, so `checkRef()` refuses:
`GET https://www.29navy.com/ → HTTP 301, expected 200`. There is no measurement
behind this change and there cannot be one — the honest status is
**unverified-against-reference**, not verified.

What it IS backed by: 25 unit tests in `NavyHeroSlider.test.ts`, proven by
mutation rather than by their own green. Restoring `SLIDE_MS = 500` /
`DELAY_MS = 3000` in the component turns **5 of them red**, so they measure this
cadence rather than passing regardless of it.

One defect found in the act of changing them, worth naming because it passed for
years: `restarts the full delay when the visitor navigates` clicked at 2000ms
and then waited 2900ms to assert the original tick had not survived. Against a
5000ms delay that check lands at 4900ms from mount — **before** the slot it
claims to have outlived — so it would have gone green while measuring nothing.
Respelled as `DELAY_MS - 1` arithmetic, which cannot rot at any delay. The old
spelling was correct at 3000 and silently vacuous at 5000; a timing change is
precisely when that class of test stops working and nothing says so.

## Post-close — the hero's first burst becomes its first slide (2026-09-21, #48, #52)

Performance work, on a page that can no longer be gated: `29navy.com` serves
this build, so `checkRef()` refuses and `bash matching/gate.sh` cannot run at
any tag. What stands in for the gate is stated per item below. Nothing here
changes a settled frame; two things change WHEN a frame becomes what it was
always going to be.

### [deviation] `.image-18 { height: auto }` at ≤767px — not in the reference

The reference's aerial `<img>` carries no `width`/`height`, so it needs no
`height: auto`, and neither did ours. Ours now carries both, from the authored
Prismic dimensions, because the aerial landing in an unreserved box IS the
layout shift on `div#Lofts`. Counted from the 24 blocking runs of 2026-09-21
against production: **0.124–0.142 in 8 of the 11 runs where the image was
allowed to load** and 0.009 in the other 3, where it happened to arrive before
the page was laid out; **never above 0.009 in the 13 runs where it was
blocked.** (An earlier wording here said "every run where the image loaded" and
"31 runs". Both were wrong, and the logs are what corrected them.)

Those attributes are presentational hints for both axes. `img { max-width:
100% }` (ref css:235) caps the width; without `height: auto` the height would
stay at the full authored pixel height. With it, used height = used width ÷
aspect ratio — what the bare `<img>` resolved to once loaded.

`height: auto` itself moves nothing. Standing in for the gate, `.image-18` and
`#Lofts` measured after full load, production against this build's production
bundle:

| Viewport | Aerial, production | Aerial, this build | `#Lofts` top    |
| -------- | ------------------ | ------------------ | --------------- |
| 390      | 389.97 × 209.86    | 390 × 209.63       | 691.86 → 691.63 |
| 767      | 766.98 × 412.73    | 767 × 412.45       | 984.73 → 984.45 |

The aerial is **0.23px / 0.28px shorter** and everything below it rises by the
same amount. That is the srcset below, not this rule: see the next item.

### [deviation] slides 2–6 say `background-image: none` until load + idle

At first paint only slide 0 carries its photograph. The other five carry an
explicit `none`, replaced by their authored URL once `load` has fired and the
main thread is idle, or the moment a visitor navigates. They are off-screen in
every frame the gate ever photographed at rest, so no settled frame differs.

The `none` is load-bearing: each slide class has a default photograph in the
stylesheet (ref css:2231-2251, the captured JPEGs), and an omitted declaration
falls through to it — five unoptimised local JPEGs at first paint, then the five
authored ones after idle. jsdom cannot see that; the smoke spec watches the real
network and fails on it.

Autoplay skips any tick that lands before they are painted, so a slow
connection never slides onto the slider's bare grey background.

### The aerial gains a `srcset` ladder — not a deviation in any rendered box

`480w, 768w, 1024w, 1440w` via imgix, `sizes="100vw"`. The image is displayed at
≤767px only and its wrapper is full-bleed there, so `100vw` is its used width.
201KB unsized, ~25KB at 768w.

It is NOT pixel-neutral, and the first draft of this entry said it was. imgix
rounds each rendition's height to a whole pixel — 480w is 480×258 (1.8605) and
768w is 768×413 (1.8596), against the master's 1600×861 (1.8583) — and once the
image has loaded the browser uses the loaded resource's ratio, not the
attributes'. Hence the 0.23px and 0.28px in the table above. No width in the
ladder avoids it: 1600 and 861 share no factor, so only the master itself
divides evenly. Accepted as sub-pixel, on an element with no gate left to
answer to; recorded so that nobody later measures it and goes looking for a
regression. The captured `/29navy/assets` fallback is not a Prismic URL, gets no
srcset and no attributes, and renders exactly as before.

**Deliberately NOT done: `NavyContact`'s photograph.** It is 304KB and its only
srcset candidate is the unsized 4240px master, which looks like the obvious next
win. That single candidate is the panel's geometry (see the note in the slice:
`sizes="100vw"` over a w-descriptor is what lands the panel on 373.34px), and the
blocking experiment shows it does not govern the score: contact blocked alone
read 74, 73, 85; slides and aerial blocked with contact still loading read
97, 96, 98.

### Checked and rejected, so the next session does not re-derive it

`components/HeroBackgroundImage.svelte` is the starter's answer to an LCP hero
— a preload in `<svelte:head>` — and `docs/COMPONENTS.md` surfaced it before
anything was written. Reuse is blocked twice over:

- **The markup.** It renders an `<img>`. These slides are the reference's
  `div.w-slide` elements painting CSS backgrounds, and the gate diffed that
  subtree against the transcribed Webflow DOM.
- **The preload itself, which is the part worth writing down.** It preloads with
  `imagesrcset` + `imagesizes`, correct for the `<img srcset>` it renders and
  wrong for a CSS background: a background cannot consume a srcset, so whichever
  candidate the browser chose would never be the URL the stylesheet asks for,
  and the photograph would download twice — once at highest priority.

What was lifted: the idea (`<svelte:head>`, `fetchpriority="high"`), its
one-preload-per-page rule, and — from `utils/preloadHidden.ts` — the
load-then-idle schedule, moved into `utils/afterLoadIdle.ts` so the slider and
the modal warm-up share one implementation instead of two.

### The aerial had a second consumer, and the blocking experiment hid it

Found the same day, after the first A/B of the change above read 99, 95, 89, 87,
90, 93 against production's 83, 74, 79, 78, 85, 92 — better in every round but
the last, and not the flat 97 that blocking "slides 2–6 + aerial" had predicted.
The blocking pattern was a URL match on `location-aerial`, so it removed BOTH
consumers of that photograph; the change only re-pointed one.

The other is `NavyLocationBand`: `div#Location.section` paints the aerial as a
CSS background (ref css:2172) and is `display: none` at ≤767px (ref css:3228).
Its authored url travelled as an inline `background-image`, and an inline
declaration is resolved when the element is parsed — whether or not the
stylesheet holding that `display: none` has arrived. Measured on the `d146bed`
deploy at phone width, resource timing `initiatorType: "css"`:

| loads                        | band's 201KB original downloaded |
| ---------------------------- | -------------------------------- |
| 412px, mobile emulation, ×10 | 6                                |
| 390px, no emulation, ×10     | 7                                |
| Lighthouse fix arm, ×6       | 5                                |

In all 13 of the 20, the fetch started BEFORE the last stylesheet finished
(e.g. `css@174` against `cssEnd=250`); in all 7 clean loads the stylesheet won.
While the mobile `<img>` used the same URL the two shared one request, which is
why production shows a single 201KB aerial and why this was invisible until the
`<img>` got its own renditions.

**Not a deviation: nothing rendered changes.** The url now travels as
`--band-photo` on the element, the stylesheet's `.section` declares the
reference's url() as that property's value and paints
`background-image: var(--band-photo)`, both citing ref css:2172. The fetch
therefore cannot start before the stylesheet that also carries `display: none`
— which is how the reference itself behaves, its url() being in its stylesheet.
On the production build the band reads 1440×900, `cover`, `50% 50%`, painted
from the authored URL, in Chromium, Firefox and WebKit; at 390px none of the
three requested it in 8 loads each. `NavyFloorPlans` already carries its trigger
images this way (`--trigger-bg`) for an unrelated reason (ref css:2984, 3038).

An explicit `background-image: none` inside the ≤767 block was considered and
left out: it would be a declaration with no reference line behind it, and the
measurement above shows no engine fetching once `display: none` is known.

### The measurement that closed #48

Twelve Lighthouse runs, performance only, default mobile emulation, production's
permalink against the `071a205` deploy, order alternated each round, **nothing
else running on the machine**:

| Arm                    | Scores                 | Simulated LCP | Layout shift           |
| ---------------------- | ---------------------- | ------------- | ---------------------- |
| production, `caef74f`  | 92, 92, 78, 88, 72, 89 | 2465–5984 ms  | 0.124–0.142 in 5 of 6  |
| this branch, `071a205` | 95, 93, 96, 97, 95, 95 | 2643–3221 ms  | 0.009 in 5, 0.000 in 1 |

Production reproduced the fleet sweep's 72 in the same sitting. What separates
the runs is the weight of the images that had FINISHED before the hero was
observed to paint, which is what the simulator then charges against it:
production 154, 189, 208, 349, 541, 770 KB scoring 92, 92, 88, 89, 78, 72; this
branch 149–205 KB in all six, the band's original fetched in none of them.

The idle machine is part of the result. The same comparison run while prettier,
node and `gh` were in use read 88, 95, 87, 95, 96 for this branch, the 88 and 87
carrying 317 and 357 ms of blocking time that no idle run has ever shown, plus
one `NO_NAVSTART` trace failure. Measure with the machine left alone.

## The privacy policy link joins the contact block (2026-10-05, reddoor-maintenance#1055)

### [deviation] `#contact .div-block-12` gains a "Privacy Policy" line — not in the reference

The reference has no `<footer>` (the reason is in `src/routes/+layout.svelte`), and `#contact.section-7` is the page's last element. GA4's terms require a posted privacy policy, so a link to `/privacy` has to sit somewhere on every page. It is one more `text-block-11` row under the contact links, styled as `.contact-link`. It is not a new component, and it adds no new rule to the transcribed stylesheet.

Measured on `vite dev` before and after, at the harness matrix, on both `/` and `/dev/match/home`:

| width | `#contact` before → after | text column before → after | document before → after |
| ----- | ------------------------- | -------------------------- | ----------------------- |
| 1440  | 712.44 → 712.44           | 712.44 → 712.44            | 4104 → 4104             |
| 991   | 1123.89 → 1151.89         | 462 → 490                  | 4735 → 4763             |
| 767   | 934.28 → 962.28           | 422 → 450                  | 3973 → 4001             |
| 390   | 682.47 → 710.47           | 422 → 450                  | 3312 → 3340             |

At 1440 the column has room and nothing moves. At 991 and below the column sets the section's height, which grows by exactly one 28px line box. That is 2.5% of the section at 991, 3.0% at 767 and 4.1% at 390, inside `maxHeightDelta` 0.05, and no region above `#contact` moves. Accepted because the alternative, a link absolutely positioned over the photograph or one in the navbar, would be a larger departure from the reference for the same legal need.

## Four departures so that every visitor can use the page (2026-12-26, #54, #67, #163)

### [deviation] The hero has a pause button

The reference has none. The slides move by themselves every five seconds, and
WCAG 2.2.2 asks for a way to stop that. The operator chose on 2026-12-26 to keep
the slides and add a small button (#54). It is a 44px dark circle at the bottom
right of the hero, on every width, and it is on screen when the page opens. It
shows only when the slides move: not under reduced motion, and not with one
slide. The arrows still do not stop the slides, as on the reference. The hero
also isolates its layers, so its button, logo and arrows no longer show through
an open popup.

**Accepted with it:** Lighthouse can score this page 55 to 68 instead of 93 when
its trace is long enough to catch the second slide, because it then takes that
slide as the largest paint (12 of 12 desktop runs with applied throttling on
2026-09-21, LCP 10.4 to 19.2 s). The page is not slow in those runs: first
paint was 0.39 to 2.1 s. A low score with `div.slide-7` as the LCP element is
this, and needs no work.

### [deviation] A hovered contact link is `#b75e52`, not `#aa4133`

The reference's red (ref css:3095) is 3.51:1 on the black panel, under the 4.5:1
that text this size needs. `#b75e52` is 4.74:1. Only the hovered link changes;
`--firebrick` is the same everywhere else.

### [deviation] The residents popups go above the nav on a short screen

The nav is `z-index: 13` and the popups are 3, as on the reference, so on a phone
held sideways the nav lay over each popup's X (#163). The electric popup, 600px
tall on a phone, had the same fault upright on any phone under about 700px of
height. The popups are now `z-index: 14` when the screen is at most 560px high,
or is a phone at most 740px high. At every larger size the nav still sits above
the popup, as on the reference. No panel is taller than the screen now either:
on a very short one the top of the panel, and its X, used to be cut off.

### [deviation] The hero's arrows answer a tap on a phone

At 479px and below, the box around the logo and tagline is the full width of the
screen and lies over both arrows, so on a phone a tap on an arrow did nothing.
The box now lets taps through. It holds no link, and nothing looks different.
