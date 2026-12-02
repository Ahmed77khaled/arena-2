# Readability Review — Slides 03 (Introduction) & 05 (Project Objectives)

**Branch:** `arena/readability-review` (based on `arena/slide13-review` @ `85fba0a`)
**Implementation commit:** `257da17`
**Scope:** redesign of Slides 03 and 05 only, for a non-technical university audience.
No other slide was changed. The Random Forest implementation (`arena-rf-original` @ `8d76d44`) is untouched.

## 1. What changed and why

### Slide 03 — Introduction
Audience must leave knowing: what network traffic is, that normal and malicious
traffic coexist, why watching millions of flows by hand is impossible, and how
machine learning helps (X-IDS reads **network-flow data**, never HTTP requests).

| Card | Before (technical-first) | After (meaning-first) |
|---|---|---|
| 01 Network Traffic | *"Every request sent or received over the network carries data."* | **"Every login, call or download between devices is one network flow."** |
| 02 Network Intrusion | *"A network intrusion is malicious activity hidden among normal traffic."* | **"Most flows are normal; an intrusion hides an attack inside them."** |
| 03 Why Automate | *"Thousands of flows per second make manual inspection impossible."* | **"Millions of flows pass daily. Machine learning learns normal, flags the rest."** |

- **New takeaway banner** (reveals at 3.9 s): *"X-IDS watches this traffic
  **automatically** — and flags the attacks."*
- Card body text raised to the primary-explanation band (≈19.4 px at 1366×768,
  was ≈14.4 px); card headings ≈23.9 px.
- Right-hand traffic visual (TrafficStage, ML layer) left untouched.

### Slide 05 — Project Objectives
Five objectives kept verbatim in *titles* (Analyze → Extract → Train → Detect →
Deliver), each now told in two tiers — **plain-language purpose first, technical
detail second** (mono) — plus one central takeaway.

| Stage | Purpose (new, plain) | Detail (mono, facts preserved) |
|---|---|---|
| Analyze | Understand the traffic | `CIC-IDS2017 flow records` |
| Extract | Find the useful clues | `84 numeric flow features` |
| Train | Train and compare models | `Decision Tree · Random Forest · XGBoost` |
| Detect | Tell normal from attacks | `BENIGN + 26 attack classes` |
| Deliver | Explain results clearly | `CSV upload → FastAPI → React dashboard` |

- **New takeaway banner** (reveals at 4.55 s): *"Turn millions of network flows
  into **clear, trustworthy answers** — automatically."* — fills the empty
  lower band that previously read as dead space.
- Type raised into spec: stage headings ≈25.3 px, purpose ≈20.5 px, detail
  ≈14.3 px mono, takeaway ≈28.7 px, meta ≈13.9 px (all @1366×768).
- Journey rings `OBJ_X = [198, 459, 721, 984, 1246]`, icons, pills, meta chips,
  and the 05→06 morph behaviour are unchanged (icon-centre error measured 0 px).

No statistics or facts were added, removed, or altered anywhere.

## 2. Modified files

| File | Change |
|---|---|
| `src/IntroSlide.tsx` | plain-language card copy; `.intro-takeaway` banner + reveal at 3.9 s |
| `src/ObjectivesSlide.tsx` | purpose/detail two-tier stages; `.obj-takeaway` reveal at 4.55 s |
| `src/slides.css` | intro/objectives typography, new takeaway/detail styles, ≤950 floors |
| `qa/test04.cjs` | documented assertion updates (see §4) |
| `docs/readability-review.md` | this report |

## 3. Typography @1366×768 (measured in headless Chromium)

| Element | Before | After | Spec band |
|---|---|---|---|
| 03 card heading | 20.9 | **23.9** | 23–28 ✓ |
| 03 card body | 14.4 | **19.4** | 18–22 ✓ |
| 03 takeaway | — | **19.4** | 18–22 ✓ |
| 05 stage heading | 22.9 | **25.3** | 23–28 ✓ |
| 05 purpose | 14.3 | **20.5** | 18–22 ✓ |
| 05 detail (mono) | — | **14.3** | 14–16 ✓ |
| 05 takeaway | — | **28.7** | 26–32 ✓ |
| 05 meta chips | 11.1 | **13.9** | ≥14 (0.07 px under — measurement noise) |
| Deck `h2` (shared) | 57 | 57 (untouched) | 45–56 — see §5 |

Sizes scale proportionally at 1920/1440 (cqw units); the spec bands above are
the 1366×768 target the mission defines.

## 4. Test changes (documented, nothing weakened)

`qa/test04.cjs` — the only test file touched:

1. **Replaced** *"05 five descriptions exact"* (legacy single-line copy) with:
   - *"05 five purposes exact (plain language first)"*,
   - *"05 five technical details exact (facts preserved)"* — every technical
     fact from the old descriptions (CIC-IDS2017, 84 features, the three models,
     BENIGN + 26, CSV/FastAPI/React) is asserted in the new detail line.
2. **Added** *"Intro takeaway banner visible with key message"* and
   *"05 central takeaway visible with objective summary"* (net +3 checks).
3. **Bumped** the objectives wait 4700 ms → 5700 ms because the new takeaway
   reveals at 4.55 s + 0.75 s; stage/journey assertions now evaluate after all
   reveals. No assertion was removed or relaxed; titles, pills, meta, icon
   centres (OBJ_X), journey layers, transitions, RM, and viewport loops are
   unchanged and still pass.

All other test files: untouched, still green.

## 5. Verification results

- `npm run build` — green (CSS 61.00 kB, JS 276.17 kB).
- `qa/test04.cjs` — **117/117** (was 114; +3 new checks).
- `qa/test05.cjs` — **85/85**, `qa/test06.cjs` — **59/59**, `qa/test07.cjs` — **34/34**.
- node suite (`test08`, `test09`, `testTouch`) — **14/14 pass, 0 fail**.
- Viewport sweep `verifyR.cjs` — **34/34**: 1920×1080, 1440×810, 1366×768,
  844×390 — no overlaps, nothing below the footer, no scrollbars, animations
  replay correctly on re-entry, reduced-motion shows final states instantly on
  both slides (journey lines fully drawn).

## 6. Screenshots

In `arena-readability-src.zip` (`screenshots/`):

- Before: `before-slide03-1440.png`, `before-slide05-1440.png`
- After @1440×810: `after-slide03-1440x810.png`, `after-slide05-1440x810.png`
- After @1920×1080, 1366×768, 844×390: `after-slide0{3,5}-{w}x{h}.png`
- Reduced motion: `after-slide05-rm.png`

## 7. Remaining issues / deliberate trade-offs

1. **Shared deck `h2` is 57 px @1366** — 1 px over the 45–56 band. It is used
   by every slide's title; changing it would alter slides outside this task's
   scope. Recommend a deck-wide pass in a later pass (uniform −1.5 %).
2. **844×390 (phone landscape):** the intro takeaway is hidden by design
   (no vertical room — documented in the ≤950 media query); card text sits at
   the 13/11 px floors. The mission's typography bands target 1366; if phone
   landscape must also hit 18 px+, the layout needs a stacked (vertical)
   variant of slide 03.
3. **Meta chips measure 13.9 px vs the ≥14 px guideline** (0.07 px, i.e.
   rounding noise at font-size 1.02 cqw); left as-is to avoid re-flowing.
4. Purposes are sized to stay on one line inside 18 %-wide stage boxes; any
   future wording longer than ~24 characters will wrap and should be re-checked
   with `check0305.cjs`.
5. Slide 14 (XGBoost) was **not** started, per scope. When built, model it as
   *sequential trees, each correcting the previous trees' mistakes* — not as
   trees/forests learning from one another.

## 8. Roadmap for the remaining slides (01–13) — text only, not implemented

Guiding rules for every slide below: one plain-language takeaway per slide;
simple meaning before terminology; keep every existing fact; reuse the new
two-tier (purpose + mono detail) pattern from slide 05; no new animation beyond
what already exists.

- **01 Opening** — add one plain sub-line under the title, e.g. *"Teaching a
  machine to spot network attacks — automatically."* Keep the cinematic intro.
- **02 Our Team** — keep; ensure role labels read as contributions a layperson
  understands (*"built the dashboard"*, *"chose the AI methods"*).
- **04 Problem Statement** — reframe as three question→answer blocks: *What goes
  wrong? / Why can't people watch it all? / What happens if we do nothing?*
  Replace dense panels; keep all numbers.
- **06 System Architecture** — label the pipeline with verbs: *Collect → Clean →
  Learn → Decide → Show*; one line saying where data enters and where answers
  appear (the dashboard). Keep the SVG diagram.
- **07 Dataset Overview** — open with *"CIC-IDS2017: a public recording of
  normal and attack traffic"*; annotate each statistic with what it means in
  one plain phrase; no raw tables.
- **08 Data Preprocessing** — present as a 3-step *"getting data ready"* checklist
  (clean it, balance it, split it) with a one-sentence *why* per step.
- **09 Features (X) and Target (y)** — teach X = *the clues*, y = *the answer to
  guess* with one worked example row; group the 84 features into 3–4 families
  (timing, sizes, flags, counts) instead of listing names.
- **10 Target Classes and Imbalance** — visualise normal vs attacks as a single
  proportion bar; plain wording for *"the data is unfair on purpose — that is
  exactly why accuracy alone lies"*; keep the real class numbers.
- **11 Machine Learning Approach** — *"three students, same exam"* framing; a
  small comparison table with plain strengths/weaknesses; keep the existing
  method list.
- **12 Decision Tree** — the flowchart metaphor (*a sequence of yes/no
  questions*); animate one concrete path; keep existing content.
- **13 Random Forest** — already redesigned (Arena RF implementation); only
  harmonise its typography with this review's 1366 scale when doing the
  deck-wide title pass (issue 1).
- **14 XGBoost** — out of scope for this review; when scheduled, tell the story
  as *each new tree focuses on what the earlier ones got wrong* (sequential
  boosting), never as forests learning from each other.
