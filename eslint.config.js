import { resolve } from "node:path"

import pluginJSON from "@eslint/json"
import pluginMD from "@eslint/markdown"
import pluginOxlint from "eslint-plugin-oxlint"
import { defineConfig, globalIgnores, includeIgnoreFile } from "eslint/config"

const gitIgnorePath = resolve(import.meta.dirname, ".gitignore")

export default defineConfig([
    includeIgnoreFile(gitIgnorePath),
    globalIgnores([
        ".vitest/",
        "coverage/",
        "dist/",
        "node_modules/",
        "package-lock.json",
        "package.json"
    ]),
    ...pluginOxlint.configs["flat/all"],
    {
        extends: [pluginJSON.configs.recommended],
        files: ["**/*.json"],
        language: "json/jsonc",
        rules: { "json/sort-keys": "error" }
    },
    {
        extends: [pluginMD.configs.recommended],
        files: ["**/*.md"],
        language: "markdown/commonmark",
        rules: { "markdown/no-missing-label-refs": "off" }
    }
])
