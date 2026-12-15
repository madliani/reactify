import Counter from "@app/blocks/Counter/Counter"
import CounterAtom from "@app/blocks/Counter/Counter.atom"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { head as first } from "es-toolkit"
import { afterAll, beforeAll, expect, suite, test, vi } from "vitest"

vi.mock(import("@app/blocks/Counter/Counter.atom"), { spy: true })

suite("counter: decrement", { concurrent: false }, () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("shouldn't trigger decrement", async () => {
        const user = userEvent.setup()
        const decrementButtonElements =
            await screen.findAllByTestId("counter__dec-btn")
        const decrementButtonElement = first(decrementButtonElements)

        if (decrementButtonElement === undefined) {
            throw new Error("The decrement button is not found")
        }

        await user.click(decrementButtonElement)

        expect(CounterAtom.decrement).toHaveBeenCalledTimes(0)
    })

    test("shouldn't decrement count", async () => {
        const INITIAL_COUNT = 0
        const RADIX = 10
        const countElement = await screen.findByTestId("counter__count")
        const count = parseInt(countElement.textContent, RADIX)

        expect(count).toBe(INITIAL_COUNT)
    })
})
