# Coffee hero — experimental composition

User requested the R3F + Three.js Animation + GSAP composition in the workflow and a Kahua hero experiment. Existing template decision and espresso/cream tokens retained; this is a focused T0 update, no new template prompt.

One procedural ceramic cup, dark coffee, saucer and three beans. Warm studio lights, illustrated not a claim about Kahua's actual cups. Original procedural geometry and SVG poster; no model licensing dependency. R3F declarative resources auto-dispose. Canvas renderer lives in infra and is selected by HeroFactory through infra.hero.provider=r3f.

Purpose: first-visit discovery of the cafe offering. Hero text/CTAs remain immediate HTML. GSAP is the sole animation writer for each property; R3F renders on demand. Scroll changes y/z rotation across the hero (scrub .45); fine-pointer vertical tilt adjusts x only, 240ms ease-out. No idle loop, no pinned scroll, no camera hijack. DPR <=1.5, 64 lathe segments, no shadow maps or postprocessing. Offscreen unmount stops rendering; cleanup reverts GSAP and removes listeners. Reduced motion/save-data use poster; error boundary/context loss restores poster. Geometry contains no random state.

Opportunity review: accept scroll-linked cup rotation and occasional fine-pointer tilt; reject spinning forever, steam particles and rotating HTML copy. Extend the current espresso/cream direction; no new catalog query required for this focused change. Confirm framing at start/middle/end, mobile, reduced motion and context failure; compare Lighthouse published baseline vs update. Tests/lint/coverage/Storybook stay off.

## Superseded by real footage — 2026-12-03

User rejected the procedural cup. Current hero uses licensed real coffee footage from Pexels instead. The 3D experiment and its dependencies were removed from Kahua. This preference is specific to this design; the project skill composition remains available for suitable future work.
