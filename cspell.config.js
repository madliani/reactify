import { defineConfig } from "cspell"

const GENERAL_DICTIONARIES =
    "en, en-US, en-GB, companies, softwareTerms, misc, fonts, fileTypes"
const NODE_DICTIONARIES = "node, npm"
const WEB_DICTIONARIES = "typescript, html, css"

const RUSSIAN_DICTIONARIES = "ru, ru-RU"

const language = [
    GENERAL_DICTIONARIES,
    NODE_DICTIONARIES,
    WEB_DICTIONARIES,
    RUSSIAN_DICTIONARIES
].join(",")

const englishWords = [
    "asynciterable",
    "browserslistrc",
    "commonmark",
    "fontawesome",
    "fontsource",
    "fortawesome",
    "heroui",
    "hotfixes",
    "madliani",
    "nanostores",
    "noscript",
    "nowrap",
    "preinitialized",
    "reactify",
    "stylelintcache",
    "stylelintignore",
    "tsrs",
    "vite",
    "vitest"
]

export default defineConfig({
    files: ["**/*"],
    ignorePaths: [
        ".vitest/",
        "assets/",
        "coverage/",
        "dist/",
        "node_modules/",
        "package-lock.json",
        "pnpm-lock.yaml",
        "public/"
    ],
    import: ["@cspell/dict-ru_ru/cspell-ext.json"],
    language,
    useGitignore: true,
    words: [...englishWords]
})
