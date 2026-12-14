import Counter from "@app/blocks/Counter/Counter"
import counterAtom from "@app/blocks/Counter/Counter.atom"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { head as first } from "es-toolkit"
import { afterAll, beforeAll, expect, suite, test, vi } from "vitest"

vi.mock(import("@app/blocks/Counter/Counter.atom"), { spy: true })

suite("counter: resetting", { concurrent: false }, () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("should trigger reset", async () => {
        const user = userEvent.setup()
        const resetButtonElements =
            await screen.findAllByTestId("counter__reset-btn")
        const resetButtonEl = first(resetButtonElements)

        if (resetButtonEl === undefined) {
            throw new Error("The resetting button is not found")
        }

        await user.click(resetButtonEl)

        expect(counterAtom.reset).toHaveBeenCalledTimes(1)
    })

    test("shouldn't reset count", async () => {
        const INITIAL_COUNT = 0
        const RADIX = 10
        const countElement = await screen.findByTestId("counter__count")
        const count = parseInt(countElement.textContent, RADIX)

        expect(count).toBe(INITIAL_COUNT)
    })
})
