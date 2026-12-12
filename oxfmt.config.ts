import { defineConfig } from "oxfmt"

export default defineConfig({
    arrowParens: "avoid",
    bracketSameLine: false,
    bracketSpacing: true,
    embeddedLanguageFormatting: "auto",
    htmlWhitespaceSensitivity: "strict",
    ignorePatterns: [
        ".env*",
        ".stylelintcache",
        ".vitest/",
        "*.tsbuildinfo",
        "coverage/",
        "dist/",
        "node_modules/",
        "npm-debug.log*",
        "package-lock.json",
        "pnpm-debug.log*",
        "pnpm-lock.yaml",
        "pnpm-workspace.yaml",
        "yarn-debug.log*",
        "yarn-error.log*"
    ],
    objectWrap: "collapse",
    printWidth: 80,
    proseWrap: "always",
    quoteProps: "preserve",
    semi: false,
    singleAttributePerLine: false,
    singleQuote: false,
    sortImports: { newlinesBetween: true },
    sortPackageJson: { sortScripts: true },
    tabWidth: 4,
    trailingComma: "none",
    useTabs: false
})
