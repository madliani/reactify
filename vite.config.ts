import { resolve } from "node:path"

import pluginTW from "@tailwindcss/vite"
import pluginReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const SERVER_PORT = 4321

const aliasApp = resolve(import.meta.dirname, "./app/")
const aliasSource = resolve(import.meta.dirname, "./src/")

export default defineConfig({
    base: "/",
    css: { transformer: "postcss" },
    devtools: { apply: "serve" },
    plugins: [pluginTW({ optimize: { minify: true } }), pluginReact()],
    resolve: { alias: { "@app": aliasApp, "@src": aliasSource } },
    server: {
        cors: true,
        forwardConsole: true,
        hmr: true,
        host: true,
        open: true,
        port: SERVER_PORT
    }
})
