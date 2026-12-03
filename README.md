# Kahua Cumbayá

Spanish-language restaurant website preview adapted from Premium Editorial 1.0.0. Static T0 scope: menu, dish pages, location and verified public contact links.

Preview: https://freela-mgmt.github.io/kahua-cumbaya/

## Development

Run `pnpm install --frozen-lockfile`, `pnpm changelog`, then `pnpm build`. Local static server: `node scripts/serve-static.mjs apps/web/out 3038 /kahua-cumbaya`.

Content: apps/web/content/es-EC/site.json. Theme: design-assets/tokens.json. Documentation: /docs. Photos are licensed stock and visibly illustrative; no claim that they depict Kahua's actual dishes. Menu prices and current availability require direct confirmation. Preview is noindex, without payments or order processing. Lighthouse enabled; tests/lint/coverage/Storybook disabled by default.

Public repository contains implementation and licensed media only. Commercial research and outreach remain outside this repository. GitHub Pages preview does not authorize outreach sending or Firebase deployment.

## Experimental 3D hero

The coffee hero uses React Three Fiber / Three.js with GSAP ScrollTrigger, an original procedural cup and a local SVG poster. It renders on demand, caps DPR at 1.5 and unmounts offscreen. Reduced motion, saved data or context failure retain the poster. The illustrative cup does not represent the restaurant’s actual crockery. Renderer selection: infra.hero.provider=r3f through HeroFactory. React/Three dependencies are isolated in the hero infra adapter; client UI loads it lazily through the composition root.
