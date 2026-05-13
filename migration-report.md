# Angular Migration Report

## Project Information

| Item | Value |
|---|---|
| Initial Angular Version | 15.2.10 |
| Target Angular Version | 21 |
| Node Version | 18.20.8 |
| npm Version | 10.8.2 |

---

# BMAD Installation

## Command Used

```bash
npx bmad-method install
```

## Observations

- BMAD installed successfully
- .bmad-core folder generated
- AI agents available

---

# Pre-Migration Analysis

## Risks Identified

- Dependency compatibility issues
- Deprecated Angular APIs
- TypeScript strictness issues
- Angular Material migration concerns

## AI/BMAD Observations

- Claude suggested incremental migration
- BMAD analysis useful for dependency review

---

# Angular 15 → 16 Migration

## Evidence and scope

| Item | Value |
|---|---|
| Baseline (e.g. `angular-contact-list-copy`) | Angular **15.2.x**, `zone.js` **~0.12.0**, CLI **~15.2.1** |
| Upgraded app (`angular-contact-list`) | Angular **16.2.12**, `@angular-devkit/build-angular` / CLI **16.2.16**, `zone.js` **~0.13.3** |
| TypeScript | **~4.9.4** (unchanged in `package.json` between baseline and upgraded tree) |
| Application source | No differences in `tsconfig.json`, `src/main.ts`, or `src/index.html` between the v15 and v16 copies; upgrade was dependency-level for this project. |

## Commands executed

Primary update (align core and CLI):

```bash
ng update @angular/core@16 @angular/cli@16 --allow-dirty --force
```

Builder aligned with CLI (this repo pins `@angular-devkit/build-angular` explicitly):

```bash
ng update @angular-devkit/build-angular@16 --allow-dirty --force
```

Post-update verification:

```bash
npm install
npm run build
npm start
```

## Dependency changes (observed)

- All `@angular/*` packages: **^15.2.0** → **^16.2.12**
- `@angular/cli` and `@angular-devkit/build-angular`: **~16.2.16**
- `zone.js`: **~0.12.0** → **~0.13.3**
- `angular.json`: upgraded tree includes optional `cli.analytics` entry; not required for the framework upgrade

This app does not list `@angular/material` in `package.json`, so no Material or `ngcc`-driven library migration was required here.

## Issues encountered

### Placeholder issues (not reproduced in logs)

Earlier draft sections listed generic “Issue 1 / Issue 2” blocks with `[paste actual error]`. **No terminal output was preserved** for those entries, so they are not repeated as factual incidents. For future hops (16→17, etc.), capture **verbatim** `ng update` / `npm` errors and exact package versions at failure time.

### Blocking issues in this repository

**None.** After dependency alignment, `npm run build` completed successfully for the Angular 16 tree.

### Common 15 → 16 issues (checklist for other codebases)

| Symptom / area | Typical cause | Fix / mitigation |
|---|---|---|
| `ng update` or peer dependency errors | Third-party packages not yet compatible with Angular 16 | Upgrade libraries first; use `--force` only after reviewing peer ranges. |
| Node / engine errors | Node outside Angular 16 supported range | Use **Node 18 LTS** (this project uses **18.20.8**). |
| TypeScript errors after update | TS outside supported range for Angular 16 | Keep **4.9.x** or move to a supported **5.x** per Angular 16 version policy; avoid ad hoc TS bumps. |
| `zone.js` / polyfill warnings | Old `zone.js` with Angular 16 | Align `zone.js` with CLI guidance (here **0.13.x**). |
| Router / URL edge cases | Custom serializers or rare routing patterns | Review `@angular/router` release notes and adjust custom `UrlSerializer` or guards if needed. |

## Build status

| Check | Result |
|---|---|
| `npm run build` (production, Angular 16 tree) | **PASS** (verified 2026-05-12) |
| `ng serve` | Not re-run in automation; verify locally after upgrade |

---

# Angular 16 → 17 Migration

## Evidence and scope

| Item | Value |
|---|---|
| Prior state (after 15→16 work) | Angular **16.2.12**, `@angular-devkit/build-angular` / CLI **16.2.16**, `zone.js` **~0.13.3**, TypeScript **~4.9.4** |
| Current app (`angular-contact-list`) | Angular **17.3.12**, `@angular-devkit/build-angular` **^17.3.17**, CLI **~17.3.17**, `zone.js` **~0.14.10**, TypeScript **~5.4.5** |
| Application bootstrap | Still **`platformBrowserDynamic` + `AppModule`** (NgModule); no mandatory standalone migration for this hop |
| Build pipeline | Still **`@angular-devkit/build-angular:browser`** (not switched to the new **`application`** builder) |

## Commands executed

Align framework and CLI (typical pattern):

```bash
ng update @angular/core@17 @angular/cli@17 --allow-dirty --force
```

Align the webpack-based builder with the CLI major:

```bash
ng update @angular-devkit/build-angular@17 --allow-dirty --force
```

Post-update:

```bash
npm install
npm run build
npm start
```

## Dependency and tooling changes (observed)

- All `@angular/*` packages: **^16.2.12** → **^17.3.12**
- `@angular/cli`: **~16.2.16** → **~17.3.17**
- `@angular-devkit/build-angular`: **^16.2.16** → **^17.3.17**
- `zone.js`: **~0.13.3** → **~0.14.10**
- `typescript`: **~4.9.4** → **~5.4.5** (Angular 17 expects a supported **5.x** line; this project landed on **5.4.5**)

## Configuration changes (observed)

In `angular.json`, **`browserTarget` was renamed to `buildTarget`** for `serve` and `extract-i18n` (Angular 17 naming). Example: `serve` configurations now reference `contact:build:production` / `contact:build:development` via **`buildTarget`** instead of **`browserTarget`**.

No change required in `src/main.ts` or `tsconfig.json` beyond what `ng update` / dependency resolution applied for this codebase.

## Issues encountered

### Verbatim errors

No `ng update` or compile error logs were archived for this hop in the repo. If you hit failures in another environment, paste the full terminal output into this section.

### Blocking issues in this repository

**None.** After dependency and TypeScript alignment, **`npm run build` succeeded** for the Angular 17 tree.

### Common 16 → 17 issues (checklist for other codebases)

| Symptom / area | Typical cause | Fix / mitigation |
|---|---|---|
| TypeScript version errors | Angular 17 requires a supported **TypeScript 5.x** | Run `ng update` so the CLI adjusts `typescript`, or set a supported 5.x per [Angular version compatibility](https://angular.dev/reference/versions). |
| `browserTarget` / schema validation | `angular.json` still uses deprecated option names | Let `ng update` migrate to **`buildTarget`** on `dev-server` and `extract-i18n`, or rename manually to match the v17 schema. |
| Third-party library build errors | Peers not updated for Angular 17 | Upgrade libraries before or with `ng update`; avoid `--force` until peer ranges are understood. |
| Optional: new **application** builder | Docs promote `@angular-devkit/build-angular:application` for new defaults | Migrating from **`browser`** to **`application`** is a separate step (SSR, budgets, prerender); this app stayed on **`browser`** and remains valid. |
| Control flow / deferred views | New `@if` / `@for` / `@defer` are optional | No migration required unless you adopt new syntax; existing templates keep working. |

## Build status

| Check | Result |
|---|---|
| `npm run build` (production, Angular 17 tree) | **PASS** (verified 2026-05-13) |
| `ng serve` | Verify locally after upgrade |

---

# Angular 17 → 18 Migration

## Evidence and scope

| Item | Value |
|---|---|
| Prior state (after 16→17 work) | Angular **17.3.12**, `@angular-devkit/build-angular` **^17.3.17**, CLI **~17.3.17**, `zone.js` **~0.14.10**, TypeScript **~5.4.5**, builder **`@angular-devkit/build-angular:browser`** with `main: src/main.ts` |
| Current app (`angular-contact-list`) | Angular **18.2.14**, `@angular-devkit/build-angular` **^18.2.21**, CLI **~18.2.21**, `zone.js` **~0.14.10** (unchanged), TypeScript **~5.4.5** (unchanged), builder **`@angular-devkit/build-angular:application`** |
| Application bootstrap | Unchanged: **`platformBrowserDynamic` + `AppModule`** in `src/main.ts` |

## Commands executed

```bash
ng update @angular/core@18 @angular/cli@18 --allow-dirty --force
```

```bash
ng update @angular-devkit/build-angular@18 --allow-dirty --force
```

Post-update:

```bash
npm install
npm run build
npm start
```

## Dependency changes (observed)

- All `@angular/*` packages: **^17.3.12** → **^18.2.14**
- `@angular/cli`: **~17.3.17** → **~18.2.21**
- `@angular-devkit/build-angular`: **^17.3.17** → **^18.2.21**
- `zone.js` and `typescript`: **no version change** in `package.json` between the v17 snapshot and this v18 tree

## Configuration changes (observed)

`angular.json` **build** target migrated from the legacy **`browser`** builder to the **`application`** builder:

| Area | Before (v17 style) | After (v18 in this repo) |
|---|---|---|
| Builder | `@angular-devkit/build-angular:browser` | `@angular-devkit/build-angular:application` |
| Entry | `main`: `src/main.ts` | `browser`: `src/main.ts` |
| Output | `outputPath`: `dist/contact` (string) | `outputPath`: `{ "base": "dist/contact" }` |
| Development build | Included `buildOptimizer`, `vendorChunk`, etc. | Slimmer options aligned with the **application** builder (e.g. no `buildOptimizer` / `vendorChunk` in the checked-in `development` configuration) |

`serve` and `extract-i18n` continue to use **`buildTarget`** (unchanged naming from v17).

Production build output layout reflects the new pipeline (e.g. hashed chunk file names under `dist/contact`).

## Issues encountered

### Verbatim errors

No `ng update` or compile error logs were archived for this hop in the repo. Paste failures here when you capture them.

### Blocking issues in this repository

**None.** **`npm run build`** completed successfully for the Angular 18 tree after the builder and dependency updates.

### Common 17 → 18 issues (checklist for other codebases)

| Symptom / area | Typical cause | Fix / mitigation |
|---|---|---|
| `angular.json` schema / option errors | Migration from **`browser`** to **`application`** builder | Run `ng update` and review [Application builder](https://angular.dev/tools/cli/build) docs; align `browser`, `outputPath.base`, and removed webpack-era flags. |
| Custom webpack / `extra-webpack` setups | **`application`** builder does not use the same extension points | Refactor to supported customization (esbuild plugins where applicable) or stay on **`browser`** temporarily if you must defer migration. |
| Budget or bundle size differences | Different bundling and chunking | Re-tune `budgets` and analyze `ng build` output. |
| Zoneless / signals / new control flow | Optional v18 features | Adopt incrementally; existing Zone.js + NgModule apps remain supported. |
| Node / TypeScript | Out-of-range engine or TS | Match [Angular 18 version policy](https://angular.dev/reference/versions); this repo kept **TS 5.4.5**. |

## Build status

| Check | Result |
|---|---|
| `npm run build` (production, Angular 18 tree) | **PASS** (verified 2026-05-13) |
| `ng serve` | Verify locally after upgrade |

---

# Angular 18 → 19 Migration

## Evidence and scope

| Item | Value |
|---|---|
| Prior state (after 17→18 work) | Angular **18.2.14**, `@angular-devkit/build-angular` **^18.2.21**, CLI **~18.2.21**, `zone.js` **~0.14.10**, TypeScript **~5.4.5**, **`application`** builder in `angular.json` |
| Current app (`angular-contact-list`) | Angular **19.2.22**, `@angular-devkit/build-angular` **^19.2.25**, CLI **~19.2.25**, `zone.js` **~0.15.1**, TypeScript **~5.8.3** |
| Application bootstrap | Unchanged: **`platformBrowserDynamic` + `AppModule`** in `src/main.ts` |
| `angular.json` | Same **`application`** builder shape as v18 (`browser`, `outputPath.base`, `polyfills`); no further builder-type migration required for this hop |

## Commands executed

```bash
ng update @angular/core@19 @angular/cli@19 --allow-dirty --force
```

```bash
ng update @angular-devkit/build-angular@19 --allow-dirty --force
```

Post-update:

```bash
npm install
npm run build
npm start
```

## Dependency and tooling changes (observed)

- All `@angular/*` packages: **^18.2.14** → **^19.2.22**
- `@angular/cli`: **~18.2.21** → **~19.2.25**
- `@angular-devkit/build-angular`: **^18.2.21** → **^19.2.25**
- `zone.js`: **~0.14.10** → **~0.15.1**
- `typescript`: **~5.4.5** → **~5.8.3** (aligns with Angular 19’s supported TypeScript range per [version compatibility](https://angular.dev/reference/versions))

## Configuration changes (observed)

- **`tsconfig.json`**: **`esModuleInterop`: `true`** is present in the post–v19 tree (improves interop with CommonJS-style typings and matches common CLI defaults after updates).
- **`angular.json`**: No structural change compared to the documented v18 **`application`** setup in this repository.

## Issues encountered

### Verbatim errors

No `ng update` or compile error logs were archived for this hop in the repo. Paste failures here when you capture them.

### Blocking issues in this repository

**None.** **`npm run build`** completed successfully for the Angular 19 tree.

### Common 18 → 19 issues (checklist for other codebases)

| Symptom / area | Typical cause | Fix / mitigation |
|---|---|---|
| `zone.js` peer dependency warnings | Angular 19 expects a **0.15.x** line | Bump **`zone.js`** with `ng update` or match the peer range in `package.json`. |
| TypeScript diagnostics / unsupported TS | TS outside Angular 19 supported range | Move to a supported **5.6+** line (this repo uses **~5.8.3**). |
| Third-party Angular libraries | Peers lagging on v19 | Upgrade libraries before or with `ng update`; resolve peer conflicts explicitly. |
| Optional: **signal inputs** / `input()` | New recommended APIs for components | Incremental adoption; existing `@Input()` decorators remain valid. |
| Optional: **incremental hydration** / SSR | New v19 server/rendering features | Only applies if you use SSR/hydration; not required for this client-only NgModule app. |
| `tsconfig` / module interop | Stricter or different default compiler options | If `ng update` adds **`esModuleInterop`**, keep it unless you have a reason to revert and adjust imports instead. |

## Build status

| Check | Result |
|---|---|
| `npm run build` (production, Angular 19 tree) | **PASS** (verified during migration-report update) |
| `ng serve` | Verify locally after upgrade |

---

# Angular 19 → 20 Migration

## Evidence and scope

| Item | Value |
|---|---|
| Prior state (after 18→19 work) | Angular **19.2.22**, `@angular-devkit/build-angular` **^19.2.25**, CLI **~19.2.25**, `zone.js` **~0.15.1**, TypeScript **~5.8.3**, **`application`** builder |
| Current app (`angular-contact-list`) | Angular **20.3.21**, `@angular-devkit/build-angular` **^20.3.25**, CLI **~20.3.25**, `zone.js` **~0.15.1**, TypeScript **~5.8.3** |
| Application bootstrap | Unchanged: **`platformBrowserDynamic` + `AppModule`** in `src/main.ts` |
| `angular.json` / `tsconfig.json` | Same **`application`** build layout and compiler options as the v19 tree in this repo (no structural delta observed for this hop) |

## Commands executed

```bash
ng update @angular/core@20 @angular/cli@20 --allow-dirty --force
```

```bash
ng update @angular-devkit/build-angular@20 --allow-dirty --force
```

Post-update:

```bash
npm install
npm run build
npm start
```

## Dependency changes (observed)

- All `@angular/*` packages: **^19.2.22** → **^20.3.21**
- `@angular/cli`: **~19.2.25** → **~20.3.25**
- `@angular-devkit/build-angular`: **^19.2.25** → **^20.3.25**
- `zone.js` and `typescript`: **no version change** in `package.json` between the documented v19 snapshot and this v20 tree (**~0.15.1** and **~5.8.3**)

## Configuration changes (observed)

No edits were required in **`angular.json`**, **`tsconfig.json`**, or bootstrap files for this application after the dependency update; the project remained on the **`application`** builder with the same options shape.

## Issues encountered

### Verbatim errors

No `ng update` or compile error logs were archived for this hop in the repo. Paste failures here when you capture them.

### Blocking issues in this repository

**None.** **`npm run build`** completed successfully for the Angular 20 tree.

### Common 19 → 20 issues (checklist for other codebases)

| Symptom / area | Typical cause | Fix / mitigation |
|---|---|---|
| Engine / Node errors | Angular 20 raises the minimum supported **Node.js** line | Upgrade Node to a version listed under [Angular version compatibility](https://angular.dev/reference/versions) before or during `ng update`. |
| Peer dependency failures | Third-party packages not yet declaring support for **v20** | Upgrade ecosystem libraries (UI kits, NgRx, etc.) to releases that list Angular 20 peers. |
| TypeScript range errors | TS outside the range supported by Angular 20 | Let `ng update` adjust **`typescript`**, or align manually with the compatibility table (this repo stayed on **~5.8.3**). |
| Unit testing / Karma | Optional move toward **Vitest** or updated Karma defaults | Only if you adopt new v20 testing schematics; existing **`@angular-devkit/build-angular:karma`** setup in this repo was unchanged. |
| Zoneless / signals / control flow | Incremental adoption paths | Optional; existing Zone.js + templates remain supported unless you opt into new patterns. |

## Build status

| Check | Result |
|---|---|
| `npm run build` (production, Angular 20 tree) | **PASS** (verified 2026-05-13) |
| `ng serve` | Verify locally after upgrade |

---

# Angular 20 → 21 Migration

(same structure)

---

# Common Dependency Issues

| Package | Problem | Resolution |
|---|---|---|
| `zone.js` | Version skew with Angular 16 | Bump to **~0.13.x** with `ng update` / `package.json` alignment |
| `@angular-devkit/build-angular` | Mismatch with `@angular/cli` | Update both to the same major (16.x) in one migration step |
| `typescript` | Angular 17 requires TS 5.x | Bump to a supported **5.x** (e.g. **~5.4.5** in this project) via `ng update` or manual alignment |
| `zone.js` | Minor skew with Angular 17 | Align to **~0.14.x** with framework update |
| `angular.json` (`serve` / `extract-i18n`) | Deprecated **`browserTarget`** property name | Rename to **`buildTarget`** (often applied by `ng update`) |
| `@angular-devkit/build-angular` | Mismatch after Angular **18** CLI bump | Keep CLI and **`build-angular`** on the same **18.x** line |
| `angular.json` (build) | Legacy **`browser`** builder vs **`application`** | For v18, migrate to **`application`** (see 17→18 section): `browser` entry, `outputPath.base`, updated `development` options |
| `zone.js` | Peer skew with Angular **19** | Bump to **~0.15.x** with the framework update |
| `typescript` | Below Angular **19** supported range | Move to supported **5.6+** (e.g. **~5.8.3** in this project) |
| `@angular-devkit/build-angular` | Mismatch after Angular **19** CLI bump | Keep CLI and **`build-angular`** on the same **19.x** line |
| `@angular-devkit/build-angular` | Mismatch after Angular **20** CLI bump | Keep CLI and **`build-angular`** on the same **20.x** line (e.g. **~20.3.25** with **^20.3.25** builder) |

---

# BMAD/AI Evaluation

## Helpful Areas

- Dependency analysis
- Error explanation
- Migration suggestions

## Limitations

- Some fixes required manual debugging
- Runtime issues not fully detected

---

# Final Conclusion

## Overall Migration Complexity

Moderate / High

## Main Challenges

- Dependency conflicts
- TypeScript strictness
- Angular Material compatibility

## Final Observations

AI-assisted workflow improved debugging and analysis speed.
