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

(same structure)

---

# Angular 17 → 18 Migration

(same structure)

---

# Angular 18 → 19 Migration

(same structure)

---

# Angular 19 → 20 Migration

(same structure)

---

# Angular 20 → 21 Migration

(same structure)

---

# Common Dependency Issues

| Package | Problem | Resolution |
|---|---|---|
| `zone.js` | Version skew with Angular 16 | Bump to **~0.13.x** with `ng update` / `package.json` alignment |
| `@angular-devkit/build-angular` | Mismatch with `@angular/cli` | Update both to the same major (16.x) in one migration step |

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
