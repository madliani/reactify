import { defineConfig } from "cspell"

const ENGLISH_DICTIONARIES = "en, en-US, en-GB"
const RUSSIAN_DICTIONARIES = "ru, ru-RU"

const GENERAL_DICTIONARIES = "companies, fileTypes, fonts, misc, softwareTerms"
const NODE_DICTIONARIES = "node, npm"
const TYPESCRIPT_DICTIONARIES = "typescript"
const WEB_DICTIONARIES = "html, css"

const language = [
    ENGLISH_DICTIONARIES,
    RUSSIAN_DICTIONARIES,
    GENERAL_DICTIONARIES,
    TYPESCRIPT_DICTIONARIES,
    NODE_DICTIONARIES,
    WEB_DICTIONARIES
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
