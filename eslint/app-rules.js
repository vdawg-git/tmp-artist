//  @ts-check

/** @type {import("eslint").Linter.Config[]} */
export const appRulesConfig = [
	{
		name: "App",
		settings: {
			vitest: {
				typecheck: true
			}
		},
		rules: {
			"arrow-body-style": "error",
			"func-style": ["error", "declaration", { allowArrowFunctions: true }],
			"no-restricted-syntax": [
				"error",
				{
					selector: "ObjectExpression > Property[method=true][kind='init']",
					message: "Use `name: () => {}` for object functions."
				}
			],
			"@eslint-react/naming-convention-ref-name": "off",
			eqeqeq: ["error", "always"],
			"no-restricted-exports": [
				"error",
				{
					restrictDefaultExports: {
						direct: true,
						named: true,
						defaultFrom: true,
						namedFrom: true,
						namespaceFrom: true
					}
				}
			]
		}
	},

	{
		name: "Framework exports",
		files: ["src/routes/**", "src/integrations/tanstack-query/**", "vite.config.ts"],
		rules: {
			"no-restricted-exports": "off"
		}
	}
]
