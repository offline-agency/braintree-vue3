# Memory: Vue ecosystem upgrade (braintree-vue3)

- Date: 2026-12-14 · Type: LIBRARY · Node target: 26 (Active LTS; local 26.13.1)
- Outcome of compatibility check: VIA LIBERA (dry-run `npm install --package-lock-only` resolved cleanly).
- Baseline: 8 published files (dist/braintree-vue3.{js,cjs,d.ts,d.cts} + .map for js/cjs + package.json/README); ESM+CJS; no CSS; exports: BraintreeClientKey, BraintreeHostedFields, BraintreeProvider, injectBraintreeClient, useBraintreeClient, useDataCollector, useHostedFields, usePayPalCheckout, useThreeDSecure, useVenmo. Baseline typecheck/typedoc already failed (duplicate `binData` vs fresh @types/braintree-web).
- Held back: TypeScript 7 exists but typedoc supports up to 6.0.x, so `^6.0.0`. VitePress stays 1.6.4 (2.x is alpha only).
- Problems: vite-plugin-dts 5 renamed `rollupTypes` to `bundleTypes` and needs `@microsoft/api-extractor` + `@vue/language-core`; `include` must list `.vue` globs. TypeDoc needed a `*.vue` shim (`src/shims-vue.d.ts`). Local braintree-web augmentations removed (now upstream).
- Decisions: committed package-lock.json (CI uses `npm ci`); CI Node matrix 24 and 26 (Vitest 5 needs >=22.12); workflows still trigger on `main` while default branch is `master` (left untouched).
- Not done: push/PR, because SSH to GitHub was denied and `gh` is not installed.
