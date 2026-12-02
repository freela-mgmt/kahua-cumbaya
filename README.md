# Kahua Cumbayá

Spanish-language restaurant website preview adapted from Premium Editorial 1.0.0. Static T0 scope: menu, dish pages, location and verified public contact links.

Preview: https://freela-mgmt.github.io/kahua-cumbaya/

## Development

Run `pnpm install --frozen-lockfile`, `pnpm changelog`, then `pnpm build`. Local static server: `node scripts/serve-static.mjs apps/web/out 3038 /kahua-cumbaya`.

Content: apps/web/content/es-EC/site.json. Theme: design-assets/tokens.json. Documentation: /docs. Photos are licensed stock and visibly illustrative; no claim that they depict Kahua's actual dishes. Menu prices and current availability require direct confirmation. Preview is noindex, without payments or order processing. Lighthouse enabled; tests/lint/coverage/Storybook disabled by default.

Public repository contains implementation and licensed media only. Commercial research and outreach remain outside this repository. GitHub Pages preview does not authorize outreach sending or Firebase deployment.
