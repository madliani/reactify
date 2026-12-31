import CounterUtilities from "@app/blocks/Counter/CounterUtilities"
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

        expect(countFromLS.unwrapOr(0)).toBe(1)
    })
})
