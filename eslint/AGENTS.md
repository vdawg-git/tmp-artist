# ESLint Rules

This directory splits the repository ESLint configuration into focused modules.

## Files

| Path               | What                                            | When to read                                                     |
| ------------------ | ----------------------------------------------- | ---------------------------------------------------------------- |
| `app-rules.js`     | App-specific ESLint rule overrides              | Changing local code style or project-specific lint policy        |
| `boundaries.js`    | Feature boundary and import-layer rules         | Changing module boundaries, allowed imports, or feature layering |
| `functional.js`    | Functional programming lint rules               | Adjusting immutability or functional style enforcement           |
| `perfectionist.js` | Sorting rules for imports, objects, and exports | Fixing sort lint failures or changing sort behavior              |
| `spelling.js`      | cspell ESLint integration                       | Adding spelling checks or adjusting ignored words                |
| `unicorn.js`       | Unicorn plugin rules                            | Changing general JavaScript/TypeScript best-practice linting     |
