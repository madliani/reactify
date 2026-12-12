import { defineConfig } from "cspell"

const GENERAL_DICTS =
    "en, en-US, en-GB, companies, softwareTerms, misc, fonts, fileTypes"
const NODE_DICTS = "node, npm"
const WEB_DICTS = "typescript, html, css"

const RU_DICTS = "ru, ru-RU"

const language = [GENERAL_DICTS, NODE_DICTS, WEB_DICTS, RU_DICTS].join(",")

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
