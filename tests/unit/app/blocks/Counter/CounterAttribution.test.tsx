import Counter from "@app/blocks/Counter/Counter"
import { cleanup, render, screen } from "@testing-library/react"
import { afterAll, beforeAll, expect, suite, test } from "vitest"

suite("counter: rendering attribution", () => {
    beforeAll(() => render(<Counter />))

    afterAll(() => {
        cleanup()
    })

    test("should render attribution", async () => {
        const attributionElement = await screen.findByTestId(
            "counter__attribution"
        )

        expect(attributionElement.textContent).toBe("@madliani")
    })
})
