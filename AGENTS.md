<!-- intent-skills:start -->

## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:

- Run `bunx --no-install --package @tanstack/intent intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `bunx --no-install --package @tanstack/intent intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.

<!-- intent-skills:end -->

## Code and boundaries

Before changing TypeScript or React code, read `code_guidelines.md`. `src/server/wrapper/` is the only client-importable server surface; its `createServerFn` exports call implementation in `src/server/`. Keep secrets, databases, and Node APIs outside the wrapper and all isomorphic modules. Check `eslint/boundaries.js` before changing the import graph; run `bun run lint` and `bunx tsc --noEmit` after code changes. `src/routeTree.gen.ts` is generated; leave it alone.

## Agent skills

### Issue tracker

Issues live in Beans under `.beans/`. Read `docs/agents/issue-tracker.md` before working with tickets, specs, or issue-tracker commands.

### Triage labels

Triage states and categories use Beans tags. Read `docs/agents/triage-labels.md` before triaging or changing an issue's role.

### Domain docs

This is a single-context repo. Read `docs/agents/domain.md` before domain modeling or using domain terms in a spec.

---

Multiple agents can work on different files.
Do not reset files you did not touch during as maybe another agent did and is still working on those.
