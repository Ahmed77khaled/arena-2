# S17 reduced-motion rendered visibility QA

**Finding.** The blank S17 image is a transient navigation handoff that the original screenshot gate could accept too early. S17 eventually painted fully on all tested paths. The under-test source was `44ee44adc49283b0a08ef391847aa2bd1d967f83`, with hosting wrapper `815ddc8b44571b6f01e9f06c213a35d775b91f63`. [App source](https://github.com/Ahmed77khaled/arena-2/commit/44ee44adc49283b0a08ef391847aa2bd1d967f83) · [Original hosting revision](https://github.com/Ahmed77khaled/arena-2-draft-preview/commit/815ddc8b44571b6f01e9f06c213a35d775b91f63)

## Root cause

S17’s reduced-motion rules immediately set the child stages to opacity 1. The outer `.importance-canvas` is a shared `.slide`. Its inactive state is transparent and hidden, and the shared reduced-motion rules shorten its opacity, transform and visibility transitions to 0.01 seconds. The original gate accepted child opacity plus a non-transition deck state. It did not check the slide ancestor or verify that the next frame contained the slide pixels. A declaration with a 10 ms duration does not guarantee a fully painted frame 10 ms after React changes the active flag. [S17 reduced-motion rules](https://github.com/Ahmed77khaled/arena-2/blob/44ee44adc49283b0a08ef391847aa2bd1d967f83/src/slides/17-feature-importance/styles.css) · [Shared slide transitions](https://github.com/Ahmed77khaled/arena-2/blob/44ee44adc49283b0a08ef391847aa2bd1d967f83/src/shared/styles/motion.css#L122-L135) · [Reduced-motion transition durations](https://github.com/Ahmed77khaled/arena-2/blob/44ee44adc49283b0a08ef391847aa2bd1d967f83/src/shared/styles/navigation.css#L41-L51) · [Original gate](https://github.com/Ahmed77khaled/arena-2-draft-preview/blob/815ddc8b44571b6f01e9f06c213a35d775b91f63/tools/s16-browser.mjs)

- Both original reduced-motion `s17-final` PNGs show the backdrop, draft notice and slide number, without readable S17 content. The original later replay and fullscreen PNGs show the content. These original PNGs are in `original-qa/` in the evidence archive. [Original CI run](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48598413706) · [Original archive](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48598413706/artifacts/16430605617)
- In the six native reduced-motion cases in CI, the old gate passed at **4.5–19.9 ms** after activation with every S17 child stage at opacity 1 and the parent still at opacity 0 / `visibility:hidden`. The recorded compositor frames immediately at or after those gates lacked the S17 ranking pixels.
- The Projector S16→S17 clip makes the handoff visible. At 22.2 ms it shows the new slide number against the backdrop while the outgoing S16 footer remains. At 52.5 ms it shows the S17 title, ranking, takeaway and footer.
- In the browser-context control, bypassing only the parent transition removed the activation opacity/visibility hold in both modes and suppressed its opacity transition events. The first fully readable compositor samples still came at 52.9 and 57.8 ms. In the Projector control, ranking pixels were already painted at 30.2 ms while the title was still absent from that sampled frame. This distinguishes the parent gate from the separate timing of the title and compositor. The temporary probe existed only in the test page.

## First fully readable rendered frame

Times are observed milliseconds after the S17 canvas changed to active. Each value is the first captured Chromium compositor PNG to match the settled reference at 90% or more of its high-contrast pixels in each of six regions. The regions cover the heading, context, flow label, first and last ranked slots, and takeaway. RGB tolerance was 35 per channel. The prior captured sample and actual PNG timestamps are recorded in the JSON. Captured frames can skip display updates, so these values are observed sample times rather than continuous display latency.

| Mode and viewport | Motion | Local Opening→End | Local S16→S17 | Local replay | CI Opening→End | CI S16→S17 | CI replay |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Projector 1440×810 | Reduced | 62.7 | 29.1 | 33.7 | 66.5 | 52.5 | 55.1 |
| Cinematic 1280×720 | Reduced | 52.7 | 37.3 | 37.1 | 77.4 | 70.8 | 69.8 |
| Projector 1440×810 | Normal | 2957.9 | 2949.4 | 2929.1 | 2964.0 | 3002.2 | 3016.7 |
| Cinematic 1280×720 | Normal | 2935.9 | 2970.3 | 2919.1 | 3072.1 | 3009.8 | 2963.1 |

The 4 desktop profiles, 12 native navigation cases and 2 reduced-motion controls completed in each environment with no recorded browser errors. The normal-motion staged reveal and replay remained distinguishable. The mesh element persisted and the deck reached 17/24 with four pending scores in every case. Both environments used Chromium 143.0.7499.4. Hardware and other browser engines were outside the run. [QA workflow and logs](https://github.com/Ahmed77khaled/arena-2/actions/runs/48605263723)

The public preview advanced to another source while testing was underway. Local and CI repeat runs therefore used independent builds pinned to the requested source and wrapper. The local build’s JS and CSS bundles and all seven WebP files match the original Pages artifact byte-for-byte. The wrapper CSS and JS match after line-ending normalization. The HTML differs only in blank whitespace. The original deployed archive digest and application markers were verified. [Original Pages build artifact](https://github.com/Ahmed77khaled/arena-2-draft-preview/actions/runs/48598413706/artifacts/16429864975)

## Proposed QA correction

Capture the evidence after the S17 ancestor is visible and opaque and the intended title and stages are ready. Verify the submitted PNG has the expected pixels before calling it a final capture. This resolves the false pass without changing the slide. The timings did not show a persistent blank state on the tested build.

## Downloadable evidence

The archive contains native frame sequences, original screenshots, the two browser-only controls, ancestor and animation event traces, screenshots of the fully readable samples, summaries and CI logs. The verified Actions archive and the evidence-only prerelease asset have identical bytes.

- [Actions artifact 16433413144](https://github.com/Ahmed77khaled/arena-2/actions/runs/48605263723/artifacts/16433413144), retention through **2027-01-09 17:33:24 UTC**
- [Download the evidence ZIP](https://github.com/Ahmed77khaled/arena-2/releases/download/evidence-s17-visibility-44ee44adc492-48605263723-1/s17-rendered-visibility-evidence.zip), 35,003,539 bytes, SHA-256 `cd745dedd42aba3ca2e079f7aa88e052b79fef3cfb440d7593ac59b0a373f733`
- [Machine-readable CI summary](summary.json) · [Manifest](manifest.json) · [Recorder](s17-visibility.mjs)
