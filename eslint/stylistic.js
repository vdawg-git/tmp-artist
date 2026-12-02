//  @ts-check

import stylistic from "@stylistic/eslint-plugin"

/** @type {import("@stylistic/eslint-plugin").RuleOptions['@stylistic/padding-line-between-statements']} */
const lineBetweenStatements = [
	// Separate major declarations.
	{
		blankLine: "always",
		prev: "*",
		next: [
			"function",
			"class",
			"type",
			"interface",
			"while",
			"do",
			"for",
			"switch"
		]
	},
	{
		blankLine: "always",
		prev: [
			"function",
			"class",
			"type",
			"interface",
			"while",
			"do",
			"for",
			"switch"
		],
		next: "*"
	},

	// Separate control-flow exits.
	{
		blankLine: "always",
		prev: "*",
		next: ["throw", "break", "continue", "return"]
	}
]

/** @type {import("eslint").Linter.Config[]} */
export const stylisticConfig = [
	{
		plugins: {
			"@stylistic": stylistic
		},

		rules: {
			"@stylistic/padding-line-between-statements": [
				"error",
				...lineBetweenStatements
			]
		}
	}
]
