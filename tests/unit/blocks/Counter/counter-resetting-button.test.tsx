import Counter from "@app/blocks/Counter/Counter"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterAll, beforeAll, expect, suite, test, vi } from "vitest"

vi.mock(import("@app/blocks/Counter/Counter.atom"), { spy: true })

suite("counter: rendering resetting button", () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("should render resetting button", async () => {
        const resettingButtonElement = await screen.findByTestId(
            "counter__resetting-btn"
        )

        expect(resettingButtonElement).toBeInTheDocument()
    })
})

suite("counter: triggering resetting button", { concurrent: false }, () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("should trigger resetting", async () => {
        const resettingButtonElement = await screen.findByTestId(
            "counter__resetting-btn"
        )

        await userEvent.setup().click(resettingButtonElement)

        const countElement = await screen.findByTestId("counter__count")
        const count = parseInt(countElement.textContent, 10)

        expect(count).toBe(0)
    })
})
