# Dependency update, 16 December 2026

Verified at **2026-12-16 08:34:35 UTC** on Node.js **26.15.0**, using pnpm **12.29.0**.
Both the full dependency audit and the production audit returned zero known vulnerabilities.
Required peer dependencies resolved without warnings. The previous review is recorded in
[dependencies-2026-11-03.md](dependencies-2026-11-03.md).

This update covers the two Astro applications, workspace packages, installed transitive and
optional dependencies, the package manager, the Cloudflare CLI, and the repository toolchain.
The results reflect the registry advisory data available at verification time.

## Selected dependency versions

The previous values are the manifest ranges at `d24292b`. The selected values are the new
manifest ranges. Registry `latest` metadata was checked for every external direct dependency.

| Package | Previous declaration | Selected declaration |
|---|---|---|
| `@astrojs/check` | `^0.9.12` | `^0.9.12` |
| `@astrojs/cloudflare` | `^14.4.4` | `^15.0.0` |
| `@astrojs/markdown-satteri` | `^0.4.7` | `^0.5.0` |
| `@astrojs/rss` | `^4.0.19` | `^4.0.20` |
| `@eslint/js` | `^10.0.1` | `^10.0.1` |
| `@types/node` | `^26.6.6` | `^26.6.12` |
| `@vitest/coverage-v8` | `^5.1.0` | `^5.1.2` |
| `astro` | `^7.4.7` | `^7.5.2` |
| `cf` | — | `^1.1.0` |
| `eslint` | `^10.14.0` | `^10.17.0` |
| `eslint-plugin-astro` | `^3.2.1` | `^3.2.3` |
| `typescript` | `~6.0.3` | `~6.0.3` |
| `typescript-eslint` | `^8.72.1` | `^8.76.0` |
| `vite` | `^8.3.5` | `^8.4.4` |
| `vitest` | `^5.1.0` | `^5.1.2` |
| `wrangler` | `^4.156.2` | `^4.173.1` |

Both applications and `@itsvari/content` now use Astro `7.5.2`, including the content package's
peer declaration. Existing `workspace:*` dependencies remain local links.

TypeScript `6.0.3` remains the selected version. The registry latest is `7.0.2`, but
`@astrojs/check@0.9.12` supports TypeScript 5 and 6 only, and `typescript-eslint@8.76.0`
requires TypeScript below `6.1.0`. TypeScript is constrained to `~6.0.3` so an incompatible
future release does not enter the toolchain automatically. No other direct dependency is
outdated according to `pnpm outdated -r --format json`.

## Cloudflare adapter v15 migration

`@astrojs/cloudflare@15.0.0` replaces Wrangler configuration and deployment with the `cf` CLI
and `cloudflare.config.ts`. Both applications now declare their Worker name, compatibility
date and flags, production domain, `workers_dev`, preview URLs, observability, and staging mode
in `cloudflare.config.ts`. The old `wrangler.jsonc` files were removed.

The application scripts now build with an explicit mode selected from `CLOUDFLARE_ENV`,
defaulting to `production`, and deploy existing Build Output with `cf deploy --prebuilt`.
Staging deploys pass `--mode staging`. Type generation uses `cf workers types`. The root
`check:workers` script runs `cf deploy --prebuilt --dry-run` from each app directory. Generated
`.cloudflare/` output and types are ignored by Git, ESLint, and TypeScript project discovery as
appropriate.

Wrangler remains a development dependency only because `scripts/publish-media.mjs` uses its R2
object upload command, which can attach the immutable cache-control metadata verified by
`check:media`. It no longer participates in building or deploying the sites.

The underlying Cloudflare toolchain resolves to `@cloudflare/vite-plugin@2.0.3`,
`miniflare@5.20261208.1`, and `workerd@1.20261208.1`. The shared `ws` resolves to the patched
`8.23.1` release.

## Package manager, Node.js, and publication delay

The root and both app manifests now declare `pnpm@12.29.0`, replacing `pnpm@12.16.1`, and the
root and both app `.node-version` files and reference Workers Builds settings now pin Node.js
`26.15.0`, replacing `26.13.0`. The shared Node.js engine is now
`^22.23.4 || ^24.22.0 || ^26.12.0`, the intersection of the current Astro, ESLint plugin, and
`cf` requirements.

pnpm's default one-day publication delay remains active. Two exact versions needed exceptions
to satisfy the request for the newest dependencies: `astro@7.5.2` and `vite@8.4.4`. Each
exception is restricted to the selected version. Future versions remain subject to the delay.
The [pnpm dependency-resolution reference](https://pnpm.io/settings/dependency-resolution#minimumreleaseageexclude)
documents these version-specific exceptions. The previous exceptions were removed.

The Workers Builds reference settings in `docs/workers-builds-settings.json` record the new
Node.js and pnpm versions. The `NODE_VERSION` and `PNPM_VERSION` variables were applied to all
four Cloudflare Workers Builds connections with the `cf` CLI and read back to confirm the saved
values match the reference settings.

## Advisory fixes and overrides

The baseline full audit reported 10 advisories: 1 critical, 4 high, and 5 moderate. The baseline
production audit reported 4 advisories: 1 high and 3 moderate. Every baseline advisory is absent
from the final audits.

| Package | Advisory | Severity | Baseline scope | Final status |
|---|---|---|---|---|
| `cross-spawn` | [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) | critical | development only | resolved |
| `cross-spawn` | [GHSA-m6qr-m48x-3xhh](https://github.com/advisories/GHSA-m6qr-m48x-3xhh) | high | development only | resolved |
| `cross-spawn` | [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) | high | development only | resolved |
| `minimatch` | [GHSA-cf2h-pxjq-68xw](https://github.com/advisories/GHSA-cf2h-pxjq-68xw) | high | development only | resolved |
| `minimatch` | [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | moderate | development only | resolved |
| `minimatch` | [GHSA-hqmv-qgp3-jx75](https://github.com/advisories/GHSA-hqmv-qgp3-jx75) | moderate | development only | resolved |
| `ws` | [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) | high | production graph | resolved |
| `css-what` | [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) | moderate | production graph | resolved |
| `css-what` | [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) | moderate | production graph | resolved |
| `css-what` | [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) | moderate | production graph | resolved |

Refreshing all workspace and transitive dependencies resolved `cross-spawn` to `7.1.2`,
`minimatch` to `11.0.13`, and `ws` to `8.23.1`. The previous minimatch override was removed
because ESLint `10.17.0` and typescript-eslint `8.76.0` now require minimatch `11.0` ranges
that resolve the patched release directly.

`svgo@4.1.0` still requires `css-what@^7.0.0`, and every published `7.x` release is affected by
the three css-what advisories. The scoped override `css-what@>=7 <8.1.0: ^8.1.0` forces the
patched ESM-only `css-what@8.1.0` release. `css-select@6.0.0` already imports css-what as ESM,
and the full build, lint, check, and test suites pass with the patched release.

## Verification commands and output

A clean detached worktree at the candidate changes was used for the final verification.

`npx --yes pnpm@12.29.0 install --frozen-lockfile --strict-peer-dependencies` exited 0. The
lockfile passed supply-chain verification, and installation emitted no peer warnings.

`npx --yes pnpm@12.29.0 outdated -r --format json` exited 1 because of the approved TypeScript
6 exception. It reported no other outdated direct dependency.

`env -u CLOUDFLARE_ENV CI=true TX02_FONT_BASE_URL=https://media.itsvari.com/fonts/tx-02/v1/ pnpm --dir apps/itsvari run build:cloudflare`
passed the frozen install, both audits, live media integrity, lint, type checks, 90 tests
across 8 test files, both production builds, and both Cloudflare deployment dry-runs.

`CI=true CLOUDFLARE_ENV=staging TX02_FONT_BASE_URL=https://media.itsvari.com/fonts/tx-02/v1/ pnpm --dir apps/itsvari run build:cloudflare`
also passed. The staging Build Output recorded mode `staging`, Worker names
`itsvari-com-website-staging` and `v4ri-music-staging`, no custom domains, and `workersDev`
enabled. The production Build Output recorded mode `production`, the production Worker names
and domains, `workersDev` disabled, and preview URLs enabled.

Each app's deploy script was also run with `--dry-run` from its own directory after building
the matching mode. `pnpm coverage` passed with the V8 coverage provider.

`npx --yes pnpm@12.29.0 audit --json` exited 0 with this complete output:

```json
{
  "advisories": {},
  "metadata": {
    "vulnerabilities": {
      "info": 0,
      "low": 0,
      "moderate": 0,
      "high": 0,
      "critical": 0
    },
    "dependencies": 230,
    "devDependencies": 249,
    "optionalDependencies": 183,
    "totalDependencies": 650
  }
}
```

`npx --yes pnpm@12.29.0 audit --prod --json` exited 0 with this complete output:

```json
{
  "advisories": {},
  "metadata": {
    "vulnerabilities": {
      "info": 0,
      "low": 0,
      "moderate": 0,
      "high": 0,
      "critical": 0
    },
    "dependencies": 223,
    "devDependencies": 0,
    "optionalDependencies": 178,
    "totalDependencies": 401
  }
}
```
