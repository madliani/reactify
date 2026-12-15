import Counter from "@app/blocks/Counter/Counter"
import { cleanup, render, screen } from "@testing-library/react"
import { afterAll, beforeAll, expect, suite, test } from "vitest"

suite("counter: rendering title", () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("should render title", async () => {
        const titleElement = await screen.findByTestId("counter__title")

        expect(titleElement.textContent).toBe("Reactify")
    })
})
