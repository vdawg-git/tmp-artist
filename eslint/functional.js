//  @ts-check

import functional from "eslint-plugin-functional"

/** @type {import("eslint").Linter.Config[]} */
export const functionalConfig = [
	functional.configs.stylistic,

	{
		rules: {
			"functional/readonly-type": "off",
			"functional/no-mixed-types": "off",
			"functional/functional-parameters": "off",
			"functional/no-return-void": "off",
			"functional/no-expression-statements": "off"
		}
	},

	{
		files: ["**/*.test.{ts,tsx}", "**/test-utilities/**"],
		...functional.configs.stylistic,
		rules: {
			...functional.configs.off.rules,
			...functional.configs.stylistic.rules,
			"functional/no-let": "off"
		}
	}
]
