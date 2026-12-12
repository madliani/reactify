import { defineConfig } from "cspell"

const GENERAL_DICT = "en, en-US, en-GB, companies, softwareTerms, misc"
const PL_DICT = "typescript, node, html, css"
const MISC_DICT = "fonts, fileTypes, npm"
const RU_DICT = "ru, ru-RU"

const dicts = [GENERAL_DICT, PL_DICT, MISC_DICT, RU_DICT]
const language = dicts.join(",")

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
