import vitePluginReact from "@vitejs/plugin-react"
import { configDefaults, defineConfig } from "vitest/config"

export default defineConfig({
    resolve: { tsconfigPaths: true },
    test: {
        ...configDefaults,
        concurrent: true,
        coverage: { enabled: true, provider: "v8", reporter: ["html", "lcov"] },
        environment: "happy-dom",
        globalSetup: [],
        globals: false,
        include: ["./tests/**/*.test.ts", "./tests/**/*.test.tsx"],
        isolate: true,
        name: "reactify-node",
        passWithNoTests: true,
        plugins: [vitePluginReact()],
        pool: "forks",
        reporters: ["default", "html"],
        restoreMocks: true,
        sequence: { concurrent: true },
        setupFiles: ["./tests/unit/setup.ts"],
        testTimeout: 5000
    }
})
