# Engine session — paste this as your first message

> Copy everything below the line into a fresh Claude Code session started in
> `C:\Users\danie\restless-egg\engine-session`.
>
> First run there, once: `npm install` (this worktree has no `node_modules` yet),
> then `npm run dev -- --port 5344` — **port 5344, not 5333.** The About session
> owns 5333 and starting a second server on it will collide.

---

We are working on the **Eden engine** — and only the engine. This is a dedicated session running in a git worktree at `C:\Users\danie\restless-egg\engine-session` on branch `engine-geometry` (off `main`). A second session is concurrently rebuilding the About page on `about-hybrid-sepia` in `C:\Users\danie\restless-egg\app`. Do not interfere with it.

Read `CLAUDE.md` first.

## The problem, in Daniel's words

> "Both the designing with and the actual output (right now the geometry is really sloppy and it is painfully obvious)."

Two distinct halves. Treat them as such:

1. **Designing with it** — the authoring experience. Can a designer actually shape this thing? Today that's `#/studio`, `#/sculpt` (`SculptPage.tsx`, form-finding: sculpt a control lattice, relax onto a buildable gridshell) and `#/shape` (`ShapePage.tsx`, direct-manipulation cage, no sliders). The larger goal Daniel has named: *an innovative way for artists to work with tech and AI — new ways to create.*
2. **The output** — the geometry itself is sloppy in a way that is "painfully obvious" on screen. Struts, joints, nesting, the relaxed gridshell. This is a quality problem you can SEE, which means you must LOOK.

## Ground rule: look before you theorize

Daniel's own note: *"you might have to rely on images/diagrams to work with claude properly."* Take him seriously.

- **Do not** reason about geometry quality from source code alone. Run the app, drive it, screenshot it, and look at the render.
- Ask Daniel for reference images or diagrams of what "good" looks like, and for annotated shots of what reads as sloppy to him. His eye is the spec here; he is architecturally trained and will see things the code will not tell you.
- When you propose a fix, show a before/after render, not a description of one.
- The `/verify` and `/run` skills and the browser tools exist for exactly this. Use them.

## Yours to work on

- `src/engine/formFinding.ts` · `geometry.ts` · `grammar.ts` · `growth.ts` · `joints.ts` · `jointGeometry.ts` · `strutOptimizer.ts` · `nesting.ts` · `components.ts` · `directManip.ts` · `species.ts` · `ecology.ts` · `sunpath.ts` · `pricing.ts` · `vec.ts` · `types.ts` (all in `src/engine/`, NOT the subfolders)
- `src/scene/*` — the three.js layer (`Scene.tsx`, `Folly.tsx`, `SculptShell.tsx`, `CageHandles.tsx`, `connectors.ts`, `overlays/`)
- `src/pages/engine/*` — the walkthrough + its diagrams
- `src/pages/SculptPage.tsx`, `src/pages/ShapePage.tsx`
- `src/state/*` (verify nothing About-side reads it before you change shape)

## DO NOT TOUCH — the other session owns these

- `src/pages/AboutPage.tsx`
- `src/pages/about/*` (including `src/pages/about/growth.ts` — **not** the same file as `src/engine/growth.ts`, which IS yours)
- `src/pages/ascent/*`, `src/pages/scroll/*` (being harvested then deleted)
- `src/engine/gongbi/*` — Clay's painting engine (garland, quality, painter, worker pool)
- `src/vendor/nonflowers/*`
- `src/pages/lab/GongbiLab.tsx`

## Contested — coordinate, don't unilaterally change

- **`src/engine/botanical/*`** — the About page imports `leafSprite`, `flowerSprite`, `PlantPath` from here. It is also plausibly engine surface. If you need to change it, keep those three exports' signatures stable, or stop and flag it.
- **`src/engine/index.ts`** (barrel), **`src/routing.ts`**, **`src/Root.tsx`** — both sessions may add to these. Expect a merge; keep edits minimal and additive.

## Rules

- Branch `engine-geometry` only. **Do not touch `main`. Do not push.** Commit locally.
- Gates before you call anything done: `npm run typecheck` (0) · `npx vitest run` (303 pass today — keep green) · `npm run build` clean.
- The engine has real test coverage (`formFinding.test.ts`, `geometry.test.ts`, `nesting.test.ts`, `growth.test.ts`, `grammar.test.ts`, `directManip.test.ts`, `sunpath.test.ts`, `pricing.test.ts`). Lean on it — geometry refactors without tests are how you ship silent regressions.
- Delegate to the Axon fleet. Edward leads engineering; Gojo gates quality; Sai owns the authoring UX; Senku is the right call for computational-design/HCI precedent if the "new ways to create" question needs research.
- Write a handoff to `docs/handoffs/YYYY-MM-DD-engine-*.md` (What/Why/Verify/Left/Files).

## Known dependency

Daniel wants to **record the Eden product/demo walkthrough tomorrow morning (his time)**. That video shows the engine. Sloppy geometry on camera is the thing this session exists to prevent — so prioritize what is *visible in a demo* over internal elegance. If a fix cannot land clean before the recording, say so early rather than shipping a half-change that looks worse on screen.

## Start here

1. `npm install`, then `npm run dev -- --port 5344`.
2. Open `#/studio`, `#/sculpt`, `#/shape`. Screenshot the actual output geometry.
3. Show Daniel what you see and ask him to mark up what reads as sloppy — do not guess at his standard.
4. Only then propose a plan.
