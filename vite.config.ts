import { resolve } from "node:path"

import pluginTW from "@tailwindcss/vite"
import pluginReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const BASE = "/"
const PORT = 4321

const aliasReact = resolve(import.meta.dirname, "./src/")
const aliasStyles = resolve(import.meta.dirname, "./styles/")

export default defineConfig({
    base: BASE,
    css: { transformer: "postcss" },
    devtools: { apply: "serve" },
    plugins: [pluginTW({ optimize: { minify: true } }), pluginReact()],
    resolve: { alias: { "@src": aliasReact, "@styles": aliasStyles } },
    server: { port: PORT }
})
