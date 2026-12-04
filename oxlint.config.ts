import { defineConfig } from "oxlint"

const ignorePatterns = [
    ".astro/",
    ".env*",
    ".stylelintcache",
    ".vitest/",
    "*.tsbuildinfo",
    "coverage/",
    "dist/",
    "node_modules/",
    "npm-debug.log*",
    "pnpm-debug.log*",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "yarn-debug.log*",
    "yarn-error.log*"
]

export default defineConfig({
    categories: { correctness: "error", perf: "error" },
    env: { astro: true, browser: true, builtin: true },
    ignorePatterns,
    options: { typeAware: true },
    plugins: [
        "eslint",
        "import",
        "jsdoc",
        "jsx-a11y",
        "node",
        "oxc",
        "promise",
        "react-perf",
        "react",
        "typescript",
        "vitest"
    ],
    rules: {
        "complexity": ["error", { max: 5, variant: "classic" }],
        "default-case-last": "error",
        "default-param-last": "error",
        "max-depth": ["error", { max: 1 }],
        "max-nested-callbacks": ["error", { max: 3 }],
        "max-params": ["error", { max: 3 }],
        "max-statements": ["error", { max: 10 }],
        "prefer-arrow-callback": "error",
        "prefer-const": "error",
        "prefer-destructuring": "error",
        "prefer-numeric-literals": "error",
        "prefer-regex-literals": "error",
        "prefer-rest-params": "error",
        "prefer-spread": "error",
        "prefer-template": "error",
        "sort-imports": "off",
        "sort-keys": "error",
        "sort-vars": "error",
        "typescript/prefer-readonly": "error",
        "typescript/prefer-readonly-parameter-types": "error"
    }
})
