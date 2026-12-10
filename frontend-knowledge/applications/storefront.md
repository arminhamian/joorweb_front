# Storefront application

**Document status: Needs Review.** This label is not an approval.

`apps/storefront` is not in the working tree. The target layout in [../architecture/project-structure.md](../architecture/project-structure.md) names a Next.js storefront. That directory was not created by this audit.

## Status

Planned. There is no package, no route, no entry, no build, and no test.

## What it must not become, when it exists

It must not import Builder or Puck. It must not own page editing. Those limits are the target architecture. They are not an implementation.

## Unknown

Tenant host resolution, the page schema package, and whether corporate pages and storefronts share one schema. Those stay open in the architecture file. This file does not decide them.
