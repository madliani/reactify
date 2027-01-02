import pluginTW from "@tailwindcss/vite"
import pluginReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
    base: "/",
    css: { transformer: "postcss" },
    devtools: { apply: "serve" },
    plugins: [pluginTW({ optimize: { minify: true } }), pluginReact()],
    resolve: { tsconfigPaths: true },
    server: {
        cors: true,
        forwardConsole: true,
        hmr: true,
        host: true,
        open: true,
        port: 5173
    }
})
