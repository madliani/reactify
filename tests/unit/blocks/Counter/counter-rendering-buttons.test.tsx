import Counter from "@app/blocks/Counter/Counter"
import { cleanup, render, screen } from "@testing-library/react"
import { head as first } from "es-toolkit"
import { afterAll, beforeAll, expect, suite, test } from "vitest"

suite("counter: rendering buttons", () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("should render increment button", async () => {
        const incrementButtonElements =
            await screen.findAllByTestId("counter__inc-btn")
        const incrementButtonElement = first(incrementButtonElements)

        expect(incrementButtonElement).toBeInTheDocument()
    })

    test("should render disabled decrement button", async () => {
        const decrementButtonElements =
            await screen.findAllByTestId("counter__dec-btn")
        const decrementButtonElement = first(decrementButtonElements)

        expect(decrementButtonElement).toBeDisabled()
    })

    test("should render reset button", async () => {
        const resetButtonElement =
            await screen.findByTestId("counter__reset-btn")

        expect(resetButtonElement).toBeInTheDocument()
    })
})
