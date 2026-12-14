import Counter from "@app/blocks/Counter/Counter"
import { cleanup, render, screen } from "@testing-library/react"
import { head as first } from "es-toolkit"
import { afterAll, beforeAll, expect, it, suite } from "vitest"

suite("Counter: Rendering", () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    it("should render title", async () => {
        const titleElement = await screen.findByTestId("counter__title")

        expect(titleElement.textContent).toBe("Reactify")
    })

    it("should render count", async () => {
        const INITIAL_COUNT = 0
        const RADIX = 10
        const countElement = await screen.findByTestId("counter__count")
        const count = parseInt(countElement.textContent, RADIX)

        expect(count).toBe(INITIAL_COUNT)
    })

    it("should render increment button", async () => {
        const incrementButtonElements =
            await screen.findAllByTestId("counter__inc-btn")
        const incrementButtonElement = first(incrementButtonElements)

        expect(incrementButtonElement).toBeInTheDocument()
    })

    it("should render disabled decrement button", async () => {
        const decrementButtonElements =
            await screen.findAllByTestId("counter__dec-btn")
        const decrementButtonElement = first(decrementButtonElements)

        expect(decrementButtonElement).toBeDisabled()
    })

    it("should render reset button", async () => {
        const resetButtonElement =
            await screen.findByTestId("counter__reset-btn")

        expect(resetButtonElement).toBeInTheDocument()
    })

    it("should render attribution", async () => {
        const attributionElement = await screen.findByTestId(
            "counter__attribution"
        )

        expect(attributionElement.textContent).toBe("@madliani")
    })
})
