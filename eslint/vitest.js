//  @ts-check

import vitest from "eslint-plugin-vitest"

/** @type {import("eslint").Linter.Config[]} */
export const vitestConfig = [
	{
		files: ["**/*.test.{ts,tsx}"],
		plugins: {
			vitest
		},

		settings: {
			vitest: {
				typecheck: true
			}
		},

		languageOptions: {
			globals: {
				...vitest.environments.env.globals
			}
		},

		rules: {
			...vitest.configs.recommended.rules,
			"vitest/no-duplicate-hooks": "error",
			"vitest/no-test-prefixes": "error",
			"vitest/no-test-return-statement": "warn",
			"vitest/padding-around-test-blocks": "warn",
			"vitest/prefer-each": "warn",
			"vitest/padding-around-describe-blocks": "warn",
			"vitest/max-nested-describe": ["error", { max: 1 }],
			"vitest/consistent-test-it": "error",
			"vitest/no-disabled-tests": "warn",
			"vitest/prefer-to-be": "warn",
			"vitest/prefer-to-have-length": "warn"
		}
	}
]
