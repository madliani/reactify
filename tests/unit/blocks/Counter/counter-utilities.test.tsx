import CounterUtilities from "@app/blocks/Counter/Counter.utilities"
import { cleanup } from "@testing-library/react"
import { afterAll, expect, suite, test } from "vitest"

suite("counter: utilities for localStorage", { concurrent: false }, () => {
    afterAll(() => {
        cleanup()
    })

    test("should store to localStorage", () => {
        expect(() => {
            CounterUtilities.setCountToLS(1)
        }).not.toThrow()
    })

    test("should restore from localStorage", () => {
        const countFromLS = CounterUtilities.getCountFromLS()

        expect(countFromLS).toBe(1)
    })
})
