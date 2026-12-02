# Code guidelines

Adapted from Vaibz's `docs/code_guidelines.md` for this TanStack Start starter. The executable lint policy is in `eslint/`.

## General

- Prefer full, noun-first names (`ImagePreviewLarge`) and verb-first function names (`getDocument`). Avoid single-letter identifiers.
- Put public exports before private implementation. Keep functions focused; document non-obvious behavior.
- Leave a blank line before a final return and after an early return.
- Favor pure functions, immutable data, explicit errors, dependency injection, and readable code over cleverness.
- This is a starter, not a compatibility-bound API: prefer sound boundaries over temporary shims.

## TypeScript

- Use `const`, `type`, `readonly`, discriminated unions, and `satisfies`. Avoid `any`, enums, and type assertions when narrowing can prove a value.
- Give exported functions explicit return types (React components excepted). Reuse types instead of copying their shapes.
- Prefer named exports. TanStack Router's generated routes and framework-required exports are exceptions.
- Prefer `undefined` to `null` for unset values; use `??` rather than `||` when only nullish values should fall back.
- Prefer early returns to `else` chains. Use declarative collection operations rather than mutation-heavy loops.
- For functions with more than two logical arguments, use an options object. Name tuple elements.
- Do not give a type and a constant the same name; use upper case for compile-time constants.

## React and TanStack Start

- Keep components focused on rendering. Put reusable state and behavior in hooks or feature modules.
- Use function components and named event handlers for non-trivial behavior. Do not add `useMemo`, `useCallback`, or `forwardRef` without a measured need.
- Keep route loaders isomorphic: they may run in the browser. Call server functions from `src/server/wrapper/` for privileged work.
- Keep wire schemas, shared constants, and inferred request/response types in `src/contracts/`. Contracts may import only Zod; they must not import application modules, Node APIs, or server implementation. Use `src/library/` for general-purpose utilities, not feature wire types.
- Keep shared React hooks in `src/hooks/`: they may use contracts, library utilities, other hooks, and server-function wrappers, but not server implementation or app bootstrap. UI modules may import hooks; neither contracts nor server internals may import hooks.
- Keep backend implementation in `src/server/` outside `wrapper/`. The wrapper contains only `createServerFn` endpoints and their client-safe declarations; it is the one import surface for frontend code. Do not re-export server implementation or secrets.
- Authenticate and authorize inside each protected server function, not only in a route guard. Validate inputs and return serializable data.
- Prefer injected dependencies over module-level state; make side effects and cleanup explicit.

## Testing

- Test the public behavior and server-function contract. Use small setup helpers instead of repeated fixtures.
- Keep `src/routeTree.gen.ts` generated. Run lint, typecheck, and build after changes; report any pre-existing failures separately.
