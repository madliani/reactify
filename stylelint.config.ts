import type { Config } from "stylelint"

export default {
    allowEmptyInput: true,
    cache: true,
    defaultSeverity: "error",
    extends: [
        "stylelint-config-standard",
        "stylelint-config-tailwindcss",
        "stylelint-config-html"
    ],
    fix: true,
    maxWarnings: 0,
    plugins: ["stylelint-no-unsupported-browser-features", "stylelint-order"],
    rules: {
        "at-rule-prelude-no-invalid": [true, { "ignoreAtRules": ["apply"] }],
        "import-notation": "string",
        "no-invalid-position-at-import-rule": null,
        "plugin/no-unsupported-browser-features": [
            true,
            {
                ignore: [
                    "css-cascade-layers",
                    "css-logical-props",
                    "css-media-range-syntax",
                    "css-nesting",
                    "intrinsic-width",
                    "viewport-unit-variants"
                ],
                severity: "error"
            }
        ],
        "selector-class-pattern": null
    }
} satisfies Readonly<Config>
