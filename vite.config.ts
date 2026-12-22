import { resolve } from "node:path"

import pluginTW from "@tailwindcss/vite"
import pluginReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const aliasApp = resolve(import.meta.dirname, "./app/")
const aliasLib = resolve(import.meta.dirname, "./lib/")
const aliasSource = resolve(import.meta.dirname, "./src/")

export default defineConfig({
    base: "/",
    css: { transformer: "postcss" },
    devtools: { apply: "serve" },
    plugins: [pluginTW({ optimize: { minify: true } }), pluginReact()],
    resolve: {
        alias: { "@app": aliasApp, "@lib": aliasLib, "@src": aliasSource }
    },
    server: {
        cors: true,
        forwardConsole: true,
        hmr: true,
        host: true,
        open: true,
        port: 5173
    }
})
