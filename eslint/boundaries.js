// @ts-check

import boundaries from 'eslint-plugin-boundaries'

/** @type {import("eslint-plugin-boundaries").ElementDescriptor[]} */
const boundaryElements = [
  { type: 'library', pattern: 'src/library', mode: 'folder' },
  { type: 'contract', pattern: 'src/contracts', mode: 'folder' },
  { type: 'hook', pattern: 'src/hooks', mode: 'folder' },
  { type: 'server-wrapper', pattern: 'src/server/wrapper', mode: 'folder' },
  { type: 'server', pattern: 'src/server', mode: 'folder' },
  { type: 'app', pattern: 'src/app', mode: 'folder' },
  { type: 'component', pattern: 'src/components', mode: 'folder' },
  { type: 'system', pattern: 'src/systems', mode: 'folder' },
  { type: 'integration', pattern: 'src/integrations', mode: 'folder' },
  {
    type: 'feature',
    pattern: 'src/features/*',
    mode: 'folder',
    capture: ['featureName'],
  },
  { type: 'route', pattern: 'src/routes', mode: 'folder' },
  { type: 'entry', pattern: 'src/{env.ts,router.tsx}', mode: 'file' },
]

/** @type {import("eslint-plugin-boundaries").DependenciesRuleOptions} */
const boundaryDependencies = {
  default: 'disallow',
  rules: [
    // Contracts and library code are client-safe. Server internals are NOT exempted for type imports.
    {
      from: {
        type: [
          'library',
          'server',
          'server-wrapper',
          'app',
          'component',
          'feature',
          'integration',
          'route',
          'system',
          'entry',
          'hook',
        ],
      },
      allow: { to: { type: 'library' } },
    },
    {
      from: {
        type: [
          'server',
          'server-wrapper',
          'app',
          'component',
          'feature',
          'integration',
          'route',
          'system',
          'entry',
          'hook',
        ],
      },
      allow: { to: { type: 'contract' } },
    },
    {
      from: {
        type: ['app', 'component', 'feature', 'integration', 'route', 'entry'],
      },
      allow: { to: { type: 'hook' } },
    },
    {
      from: { type: 'hook' },
      allow: { to: { type: ['hook', 'server-wrapper'] } },
    },
    { from: { type: 'server' }, allow: { to: { type: 'server' } } },
    {
      from: { type: 'server-wrapper' },
      allow: { to: { type: ['server', 'server-wrapper'] } },
    },
    // The wrapper is the sole public server entry point for isomorphic code.
    {
      from: {
        type: [
          'app',
          'component',
          'feature',
          'integration',
          'route',
          'system',
          'entry',
        ],
      },
      allow: { to: { type: 'server-wrapper' } },
    },
    { from: { type: 'app' }, allow: { to: { type: ['feature', 'system'] } } },
    { from: { type: 'component' }, allow: { to: { type: 'app' } } },
    {
      from: { type: 'feature' },
      allow: { to: { type: ['app', 'component', 'system'] } },
    },
    {
      from: { type: ['route', 'entry'] },
      allow: {
        to: {
          type: [
            'app',
            'component',
            'feature',
            'integration',
            'system',
            'route',
          ],
        },
      },
    },
  ],
}

/** @type {import("eslint").Linter.Config[]} */
export const boundariesConfig = [
  {
    name: 'Boundaries',
    plugins: { boundaries },
    settings: {
      'boundaries/elements': boundaryElements,
      'boundaries/ignore': [
        '**/*.test.{ts,tsx}',
        'src/routeTree.gen.ts',
        '*.config.ts',
      ],
      'import/resolver': { typescript: { alwaysTryTypes: true } },
    },
    rules: {
      'boundaries/dependencies': ['error', boundaryDependencies],
      'boundaries/no-unknown-files': 'error',
    },
  },
  {
    files: ['src/contracts/**/*.{ts,tsx}'],
    rules: {
      // Contracts are wire schemas and types, never a back door into app or server code.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['*', '!zod'],
              message:
                'Contracts may import only zod; keep them free of runtime and application dependencies.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/server/wrapper/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ExportNamedDeclaration[source], ExportAllDeclaration',
          message:
            'Define a createServerFn endpoint here; do not re-export server implementation.',
        },
      ],
    },
  },
]
