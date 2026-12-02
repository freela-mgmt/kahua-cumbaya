# Animation opportunities — first template composition

| # | Location | Today | Purpose | Frequency | Suggested motion |
| --- | --- | --- | --- | --- | --- |
| 1 | apps/web/src/components/store.tsx, section data-reveal | Sections already have entry hooks | Prevent jarring change | Once | Preserve 12px/opacity reveal, 350ms cubic-bezier(.23,1,.32,1), 160ms opacity-only reduced version |
| 2 | store.tsx, actionClass | Contact links lack press release transition | Feedback | Occasional | Transition transform 160ms; active scale .97 / 100ms; keyboard and reduced motion remain stationary |

Rejected: animated filter results (keyboard/reading); parallax hero (function: food image needs stability); FAQ height animation (native immediate expansion adequate); recurring hero intro (frequency and immediate CTA access).

Verdict: template is already close. Correct action feedback and image hover duration; keep one entrance per section. Implement via animate, then review actual mobile and reduced-motion behavior.
