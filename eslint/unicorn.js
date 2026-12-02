//  @ts-check

import unicorn from "eslint-plugin-unicorn"

/** @type {import("eslint").Linter.Config[]} */
export const unicornConfig = [
	unicorn.configs.recommended,
	{
		rules: {
			"unicorn/better-regex": "warn",
			"unicorn/prefer-spread": "off",
			"unicorn/no-array-reduce": "off",
			"unicorn/no-array-callback-reference": "off",
			"unicorn/empty-brace-spaces": "off",
			"no-array-for-each": "off",
			"unicorn/no-useless-undefined": [
				"error",
				{ checkArrowFunctionBody: false, checkArguments: false }
			]
		}
	}
]
