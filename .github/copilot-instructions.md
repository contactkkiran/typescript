# Copilot / AI Agent Guide for this repository

Purpose: Small TypeScript learning examples. The repo contains paired `.ts` and `.js` files that are example snippets (not a packaged app). Treat `.ts` as the canonical source.

Big picture
- Structure: flat collection of self-contained example files (e.g., `arraysconcept.ts`, `unionconcept.ts`, `loops.ts`). Each demonstrates a single TypeScript concept.
- No central build or test system detected (no `package.json` or `tsconfig.json` present). Changes should be conservative and localized.

What to edit
- Edit only `.ts` files. Many `.js` files appear to be compiled outputs; do not modify them directly unless the user explicitly asks for a compiled artifact change.
- Keep examples self-contained: avoid introducing cross-file imports or changing global execution behavior (these files usually run top-level `console.log`).

Build / Run (how to verify changes)
- If TypeScript is not installed in the environment, set up quickly:
  - `npm init -y && npm install -D typescript`
  - Create a `tsconfig.json` only if you are standardizing compilation.
- Compile and run a single example:
  - `npx tsc arraysconcept.ts && node arraysconcept.js`
  - Or compile all `.ts` files with `npx tsc` after adding a `tsconfig.json`.

Project-specific conventions / patterns
- Paired filenames: each concept has both `name.ts` and `name.js`. Treat `.ts` as source of truth.
- Top-level script style: files are script-style (no exports). Preserve console outputs and example variables when editing.
- Minimal external dependencies: examples use only built-in types and runtime. Avoid adding libraries unless requested.

Editing guidelines for AI agents
- Small, focused PRs: when changing behavior, modify only the relevant `.ts` file and update the compiled `.js` only if asked to produce runnable artifacts in the repo.
- Preserve pedagogical intent: keep variable names and example values readable and consistent (e.g., `names`, `employees`, `values`).
- Avoid converting files to modules or changing module system; maintain the current top-level script execution model.

Examples (how to apply the rules)
- To fix a bug in `arraysconcept.ts`, edit `arraysconcept.ts`, run `npx tsc arraysconcept.ts`, then run `node arraysconcept.js` to verify output.
- To add a new example, create `newtopic.ts` (self-contained). Do not add compiled `.js` unless the repo owner requests committed build artifacts.

When you can't find build config
- If changes require a reproducible build or tests, ask the repo owner before adding `package.json` or `tsconfig.json`. Do not assume an npm workflow is already desired.

If you add project-level files
- If you introduce `package.json` or `tsconfig.json`, add a short README snippet describing how to build and run.

Contact / feedback
- After applying changes, run the example locally and report the exact commands and outputs in the PR description so reviewers can reproduce.

End of instructions.
