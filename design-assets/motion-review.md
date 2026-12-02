# Motion review

| Before | After | Why |
| --- | --- | --- |
| Template photo hover 500ms | 240ms strong ease-out | Occasional feedback stays under UI budget |
| Contact action transition-colors only | Transform and color transition, 160ms release / 100ms press | Interruptible response to touch |
| Implicit site demo flag controls notice | Visible preview notice on all pages | Keep preview transparent while using verified business facts |

Verdict: Approve. No parallax, smooth-scroll or bounce. Section entrances are one movement per container, 350ms marketing reveal, no staggered nested content. Only transform/opacity; hero is immediately visible. Keyboard focus is not animated and reveals hidden content. Hover movement gated to fine pointer; reduced motion removes transforms and retains short opacity. Browser inspection: desktop 1440px and mobile 390px, first load and scroll; menu remains immediate. No functional action waits for motion.
