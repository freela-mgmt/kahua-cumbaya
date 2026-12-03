# Motion review

| Before | After | Why |
| --- | --- | --- |
| Template photo hover 500ms | 240ms strong ease-out | Occasional feedback stays under UI budget |
| Contact action transition-colors only | Transform and color transition, 160ms release / 100ms press | Interruptible response to touch |
| Implicit site demo flag controls notice | Visible preview notice on all pages | Keep preview transparent while using verified business facts |

Verdict: Approve. No parallax, smooth-scroll or bounce. Section entrances are one movement per container, 350ms marketing reveal, no staggered nested content. Only transform/opacity; hero is immediately visible. Keyboard focus is not animated and reveals hidden content. Hover movement gated to fine pointer; reduced motion removes transforms and retains short opacity. Browser inspection: desktop 1440px and mobile 390px, first load and scroll; menu remains immediate. No functional action waits for motion.

# 3D hero review — 2026-12-03

| Before | After | Why |
| --- | --- | --- |
| Static hero food photograph | Procedural illustrative cup and saucer, demand-rendered | First-visit discovery of coffee offering requested by user |
| Potential always-on 3D render | Demand mode; GSAP invalidates only on motion; offscreen unmount | Avoid idle GPU work |
| Canvas loading/error gap | Reserved SVG poster and error/context-loss fallback | Keep visual and contact path available |
| Unlimited pointer movement | Fine-pointer x tilt limited to .14 rad range, 240ms power3.out | Responsive small feedback; no touch interference |

Verdict: Approve for the experiment. GSAP alone writes rotation: scroll y/z with .45 scrub and pointer x with a 240ms ease-out. No pinning, loops, bouncing copy or animated keyboard actions. Text/CTA remain HTML and visible from initial render. Static poster is used for reduced-motion/save-data. Desktop 1440×1000 and mobile 390×844 checked. Actual WebGL context loss exercised in browser, not merely a disabled flag; poster restored. Original procedural model and poster are illustrative. Browser driver readback warning during screenshots and upstream Three.Clock deprecation warning observed; no application exceptions during normal rendering. Local Lighthouse preliminary performance 87, accessibility 100; published measurement follows.

## Real footage revision — 2026-12-03

| Before | After | Why |
| --- | --- | --- |
| Rejected procedural 3D cup | Licensed coffee footage | User requested real footage |
| JS/WebGL renderer | Native video, 395KB, no audio | Reduce implementation and decoding cost |
| Decorative motion on all devices | Desktop loop, explicit pause; poster on mobile/reduced motion/save-data | Keep movement controllable and avoid mobile transfer |

Review plan: verify playback, pause/resume, offscreen pause, mobile poster without video download, reduced motion, contrast and fallback. No content or CTA entrance delay. Final browser results recorded in research handoff.

Browser result: desktop native video plays muted in a loop; manual pause returns paused=true; scrolling to footer pauses playback. At 390px the video element is absent and the poster loads, with no horizontal overflow. Reduced motion on desktop also removes the video. The hero text and menu link remain legible on both layouts. Approved for publication.

## Fullscreen clarity revision — 2026-12-03

The user requested sharper footage and a full-visible-area hero. Replaced the source clip (inherent soft focus), exported at 1080p CRF20, replaced the poster, and removed the hero content gutter/rounded rectangle. Transparent navigation and preview notice overlay the video; hero height is 100svh with stable mobile viewport behavior. Playback, pause and reduced-motion behavior unchanged. No new entrance effect or parallax.

The replacement media uses distinct filenames (espresso-hero-1080.mp4 / espresso-poster-1920.webp) so existing visitors do not retain the earlier low-resolution media from cache. Native pause/offscreen behavior retained. Fullscreen bounds must equal viewport origin/width/height; interior menu/detail pages retain ordinary navigation.
