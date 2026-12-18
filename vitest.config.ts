import vitePluginReact from "@vitejs/plugin-react"
import { configDefaults, defineConfig } from "vitest/config"

export default defineConfig({
    plugins: [vitePluginReact()],
    resolve: { tsconfigPaths: true },
    test: {
        ...configDefaults,
        coverage: { enabled: true, provider: "v8", reporter: ["html", "lcov"] },
        environment: "happy-dom",
        globalSetup: [],
        globals: false,
        include: ["./tests/**/*.test.ts", "./tests/**/*.test.tsx"],
        name: "reactify-node",
        passWithNoTests: true,
        reporters: ["default", "html"],
        restoreMocks: true,
        sequence: { concurrent: true },
        setupFiles: ["./tests/unit/setup.ts"],
        testTimeout: 5_000
    }
})
