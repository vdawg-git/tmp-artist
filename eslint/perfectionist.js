//  @ts-check

import perfectionist from "eslint-plugin-perfectionist"

/** @type {import('eslint-plugin-perfectionist').SortImportsOptions[number]} */
const sortImports = {
	type: "natural",
	order: "desc",
	fallbackSort: { type: "alphabetical", order: "asc" },
	newlinesBetween: 0,
	internalPattern: ["^#.+"],
	sortSideEffects: true,
	environment: "bun",
	groups: [
		["builtin", "bun"],
		"external",
		"internal",
		"parent",
		"sibling",
		"index",
		"unknown",
		{ newlinesBetween: 1 },

		["type-builtin", "type-bun"],
		"type-external",
		"type-internal",
		"type-parent",
		"type-sibling",
		"type-index",
		"type",
		{ newlinesBetween: 1 },

		"side-effect",
		"side-effect-style"
	],
	customGroups: [
		{
			groupName: "type-bun",
			elementNamePattern: "^bun:",
			modifiers: ["type"]
		},
		{
			groupName: "bun",
			elementNamePattern: "^bun:"
		},
	]
}

/** @type {import('eslint-plugin-perfectionist').SortObjectsOptions[number]} */
const sortObjects = {
	// prettier-ignore
	groups: [
		"top",
		"top-id",
		"top-name",
		"top-suffixed",
		"up",
		"input",
		"output",
		"source", "target",
		"source-handle", "target-handle",
		"unknown",

		"r", "g", "b", "alpha",


		"dirTop", "dirRight", "dirBottom", "dirLeft",
		"dirTopAlt", "dirRightAlt", "dirBottomAlt", "dirLeftAlt",

		"x", "y",
		"xAlt", "yAlt",
		"width", "height",
		"widthAlt", "heightAlt",


		"multiline-method"
	],
	customGroups: [
		{
			groupName: "top",
			elementNamePattern: "^(?:status|type|kind)$"
		},
		{
			groupName: "top-id",
			elementNamePattern: "^id$"
		},
		{
			groupName: "top-name",
			elementNamePattern: "^name$"
		},
		{
			groupName: "top-suffixed",
			elementNamePattern: "(?:Status|Type|Kind|Name|type|Id)$"
		},

		{
			groupName: "up",
			elementNamePattern: { pattern: "(?:label|title)$", flags: "i" }
		},

		{ groupName: "input", elementNamePattern: "^inputs?$" },
		{ groupName: "output", elementNamePattern: "^outputs?$" },
		{ groupName: "source", elementNamePattern: "^source$" },
		{ groupName: "target", elementNamePattern: "^target$" },
		{ groupName: "source-handle", elementNamePattern: "^sourceHandle$" },
		{ groupName: "target-handle", elementNamePattern: "^targetHandle$" },

		{ groupName: "r", elementNamePattern: "^r$" },
		{ groupName: "g", elementNamePattern: "^g$" },
		{ groupName: "b", elementNamePattern: "^b$" },
		{ groupName: "alpha", elementNamePattern: "^(?:a|alpha)$" },

		{ groupName: "x", elementNamePattern: "^x$" },
		{ groupName: "y", elementNamePattern: "^y$" },
		{ groupName: "xAlt", elementNamePattern: "^.+X$" },
		{ groupName: "yAlt", elementNamePattern: "^.+Y$" },

		{ groupName: "width", elementNamePattern: "(?:width)$" },
		{ groupName: "height", elementNamePattern: "(?:height)$" },
		{ groupName: "widthAlt", elementNamePattern: "^.+Width$" },
		{ groupName: "heightAlt", elementNamePattern: "^.+Height$" },

		{ groupName: "dirTop", elementNamePattern: "^top$" },
		{ groupName: "dirRight", elementNamePattern: "^right$" },
		{ groupName: "dirBottom", elementNamePattern: "^bottom$" },
		{ groupName: "dirLeft", elementNamePattern: "^left$" },
		{ groupName: "dirTopAlt", elementNamePattern: "^.+Top$" },
		{ groupName: "dirRightAlt", elementNamePattern: "^.+Right$" },
		{ groupName: "dirBottomAlt", elementNamePattern: "^.+Bottom$" },
		{ groupName: "dirLeftAlt", elementNamePattern: "^.+Left$" }
	],

	partitionByNewLine: true,
	partitionByComment: true
}

/** @type {import('eslint-plugin-perfectionist').SortObjectsOptions[number]} */
const sortObjectsIgnore = {
	useConfigurationIf: {
		declarationMatchesPattern: "^enumMap"
	}
}

/** @type {import('eslint-plugin-perfectionist').SortObjectTypesOptions[number]} */
const sortObjectTypes = {
	type: "natural",
	// prettier-ignore
	groups: [
		"top",
		"top-id",
		"top-name",
		"top-suffixed",
		"up",
		"input",
		"output",
		"source", "target",
		"source-handle", "target-handle",
		"unknown",

		"r", "g", "b", "alpha",

		"dirTop", "dirRight", "dirBottom", "dirLeft",
		"dirTopAlt", "dirRightAlt", "dirBottomAlt", "dirLeftAlt",

		"x", "y",
		"xAlt", "yAlt",
		"width", "height",
		"widthAlt", "heightAlt",

		"multiline-method"
	],
	customGroups: [
		{
			groupName: "top",
			elementNamePattern: "^(?:status|type|kind)$"
		},
		{
			groupName: "top-id",
			elementNamePattern: "^id$"
		},
		{
			groupName: "top-name",
			elementNamePattern: "^name$"
		},
		{
			groupName: "top-suffixed",
			elementNamePattern: "(?:Status|Type|Kind|Name|type|Id)$"
		},

		{
			groupName: "up",
			elementNamePattern: { pattern: "(?:label|title)$", flags: "i" }
		},

		{ groupName: "input", elementNamePattern: "^inputs?$" },
		{ groupName: "output", elementNamePattern: "^outputs?$" },
		{ groupName: "source", elementNamePattern: "^source$" },
		{ groupName: "target", elementNamePattern: "^target$" },
		{ groupName: "source-handle", elementNamePattern: "^sourceHandle$" },
		{ groupName: "target-handle", elementNamePattern: "^targetHandle$" },

		{ groupName: "r", elementNamePattern: "^r$" },
		{ groupName: "g", elementNamePattern: "^g$" },
		{ groupName: "b", elementNamePattern: "^b$" },
		{ groupName: "alpha", elementNamePattern: "^(?:a|alpha)$" },

		{ groupName: "x", elementNamePattern: "^x$" },
		{ groupName: "y", elementNamePattern: "^y$" },
		{ groupName: "xAlt", elementNamePattern: "^.+X$" },
		{ groupName: "yAlt", elementNamePattern: "^.+Y$" },

		{ groupName: "width", elementNamePattern: "(?:width)$" },
		{ groupName: "height", elementNamePattern: "(?:height)$" },
		{ groupName: "widthAlt", elementNamePattern: "^.+Width$" },
		{ groupName: "heightAlt", elementNamePattern: "^.+Height$" },

		{ groupName: "dirTop", elementNamePattern: "^top$" },
		{ groupName: "dirRight", elementNamePattern: "^right$" },
		{ groupName: "dirBottom", elementNamePattern: "^bottom$" },
		{ groupName: "dirLeft", elementNamePattern: "^left$" },
		{ groupName: "dirTopAlt", elementNamePattern: "^.+Top$" },
		{ groupName: "dirRightAlt", elementNamePattern: "^.+Right$" },
		{ groupName: "dirBottomAlt", elementNamePattern: "^.+Bottom$" },
		{ groupName: "dirLeftAlt", elementNamePattern: "^.+Left$" }
	],

	partitionByNewLine: true,
	partitionByComment: true
}

/** @type {import('eslint-plugin-perfectionist').SortUnionTypesOptions[number]} */
const sortUnionTypes = {
	type: "natural",
	groups: ["unknown", "undefined", "null"],
	customGroups: [
		{
			groupName: "undefined",
			elementNamePattern: "^undefined$",
			selector: "nullish"
		},
		{
			groupName: "null",
			elementNamePattern: "^null$",
			selector: "nullish"
		}
	]
}

/** @type {import('eslint-plugin-perfectionist').SortClassesOptions[number]} */
const sortClasses = {
	type: "natural",
	partitionByNewLine: true,
	groups: [
		["property", "accessor-property"],
		"private-property",
		"constructor",
		["method", "function-property"],
		"private-method",
		"private-function-property",
		"private-accessor-property",
		"unknown"
	]
}

/** @type {import("eslint").Linter.Config[]} */
export const perfectionistConfig = [
	perfectionist.configs["recommended-natural"],

	{
		rules: {
			"perfectionist/sort-classes": ["warn", sortClasses],

			"perfectionist/sort-imports": ["warn", sortImports],

			"perfectionist/sort-modules": [
				"off", // it does not move doc-comments consistently, which is a pain
				{ type: "natural", partitionByComment: true }
			],

			"perfectionist/sort-objects": ["warn", sortObjectsIgnore, sortObjects],

			"perfectionist/sort-object-types": ["warn", sortObjectTypes],

			"perfectionist/sort-union-types": ["warn", sortUnionTypes]
		}
	}
]
