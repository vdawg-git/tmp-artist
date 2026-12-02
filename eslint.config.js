// @ts-check

import storybook from 'eslint-plugin-storybook'
import { tanstackConfig } from '@tanstack/eslint-config'
import eslintReact from '@eslint-react/eslint-plugin'
import { perfectionistConfig } from './eslint/perfectionist.js'
import { boundariesConfig } from './eslint/boundaries.js'
import { unicornConfig } from './eslint/unicorn.js'
import { appRulesConfig } from './eslint/app-rules.js'
import { functionalConfig } from './eslint/functional.js'
import { stylisticConfig } from './eslint/stylistic.js'
import { vitestConfig } from './eslint/vitest.js'

export default [
  ...tanstackConfig,
  {
    name: 'tanstack-override',
    rules: {
      'import/no-cycle': 'off',
      'import/order': 'off',
      'sort-imports': 'off',
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/require-await': 'off',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'separate-type-imports',
          disallowTypeAnnotations: true,
        },
      ],
      'pnpm/json-enforce-catalog': 'off',
    },
  },
  ...perfectionistConfig,
  eslintReact.configs['recommended-typescript'],
  { rules: { '@eslint-react/naming-convention-ref-name': 'off' } },
  ...unicornConfig,
  ...appRulesConfig,
  ...boundariesConfig,
  ...functionalConfig,
  ...stylisticConfig,
  ...vitestConfig,
  {
    files: ['.storybook/*.{ts,tsx}'],
    rules: {
      'boundaries/no-unknown-files': 'off',
      'no-restricted-exports': 'off',
    },
  },
  {
    files: ['**/*.stories.@(js|jsx|mjs|ts|tsx)'],
    rules: { 'no-restricted-exports': 'off' },
  },
  {
    files: ['src/router.tsx'],
    rules: { '@typescript-eslint/consistent-type-definitions': 'off' },
  },
  {
    files: ['src/env.ts'],
    rules: { 'unicorn/prevent-abbreviations': 'off' },
  },
  {
    ignores: [
      'eslint.config.js',
      'eslint/',
      'prettier.config.*',
      'src/routeTree.gen.ts',
      '**/*.gen.ts',
      '**/*.snap',
      '**/dist/',
      '**/build/',
      '**/coverage/',
      'storybook-static/',
      '**/scratch-*',
    ],
  },
  ...storybook.configs['flat/recommended'],
]
