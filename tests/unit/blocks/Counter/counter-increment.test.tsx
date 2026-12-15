import Counter from "@app/blocks/Counter/Counter"
import CounterAtom from "@app/blocks/Counter/Counter.atom"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { head as first } from "es-toolkit"
import { afterAll, beforeAll, expect, suite, test, vi } from "vitest"

vi.mock(import("@app/blocks/Counter/Counter.atom"), { spy: true })

suite("counter: increment", { concurrent: false }, () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("should trigger increment", async () => {
        const user = userEvent.setup()
        const incrementButtonElements =
            await screen.findAllByTestId("counter__inc-btn")
        const incrementButtonElement = first(incrementButtonElements)

        if (incrementButtonElement === undefined) {
            throw new Error("The increment button is not found")
        }

        await user.click(incrementButtonElement)

        expect(CounterAtom.increment).toHaveBeenCalledTimes(1)
    })

    test("should increment count", async () => {
        const INCREMENTED_COUNT = 1
        const RADIX = 10
        const countElement = await screen.findByTestId("counter__count")
        const count = parseInt(countElement.textContent, RADIX)

        expect(count).toBe(INCREMENTED_COUNT)
    })
})
