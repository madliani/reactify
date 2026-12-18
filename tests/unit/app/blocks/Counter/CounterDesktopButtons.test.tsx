import Counter from "@app/blocks/Counter/Counter"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { head as first } from "es-toolkit"
import { afterAll, beforeAll, expect, suite, test } from "vitest"

suite("counter: rendering desktop buttons", () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("shouldn't render increment button", async () => {
        const incrementButtonElements = await screen.findAllByTestId(
            "counter__inc-btn--desk"
        )
        const incrementButtonElement = first(incrementButtonElements)

        expect(incrementButtonElement).toBeInTheDocument()
    })

    test("shouldn't render disabled decrement button", async () => {
        const decrementButtonElements = await screen.findAllByTestId(
            "counter__dec-btn--desk"
        )
        const decrementButtonElement = first(decrementButtonElements)

        expect(decrementButtonElement).toBeDisabled()
    })
})

suite(
    "counter: triggering increment in desktop buttons",
    { concurrent: false },
    () => {
        beforeAll(() => render(<Counter />))

        afterAll(() => {
            cleanup()
        })

        test("should trigger increment", async () => {
            const incrementButtonElement = await screen.findByTestId(
                "counter__inc-btn--desk"
            )

            await userEvent.setup().click(incrementButtonElement)

            const countElement = await screen.findByTestId("counter__count")
            const count = parseInt(countElement.textContent, 10)

            expect(count).toBe(1)
        })
    }
)

suite(
    "counter: triggering decrement in desktop buttons",
    { concurrent: false },
    () => {
        beforeAll(() => render(<Counter />))

        afterAll(() => {
            cleanup()
        })

        test("shouldn't trigger decrement", async () => {
            const decrementButtonElement = await screen.findByTestId(
                "counter__dec-btn--desk"
            )

            await userEvent.setup().click(decrementButtonElement)

            const countElement = await screen.findByTestId("counter__count")
            const count = parseInt(countElement.textContent, 10)

            expect(count).toBe(0)
        })
    }
)
