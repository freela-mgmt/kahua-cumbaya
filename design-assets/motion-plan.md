# Motion plan

Emil/ask-emil route: animate for subtle section entrances and press feedback, then review-animations. No library required. Warm, relaxed editorial personality; actions remain immediate.

| Surface | Purpose / frequency | Recipe | Mobile / reduced motion |
| --- | --- | --- | --- |
| Below-fold sections | Prevent jarring appearance, once per section | 12px translateY + opacity, 350ms cubic-bezier(.23,1,.32,1), IntersectionObserver | Same; reduced motion removes movement and keeps 160ms opacity |
| Contact/menu links | Press feedback, occasional | scale .97, 100ms press / 160ms release | No transform under reduced motion; keyboard focus stays still |
| Photos | Indicate clickable content, occasional | scale 1.02, 240ms strong ease-out | Fine hover pointer only; disabled under reduced motion |
| Menu filtering / focus / FAQ | Reading and direct actions | Immediate native updates | No decorative delays |

No parallax, smooth-scroll hijacking, looping motion or hero content hiding. CTA visible from initial server render.
