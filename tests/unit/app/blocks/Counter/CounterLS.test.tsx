import CounterLS from "@app/blocks/Counter/CounterLS"
import { cleanup } from "@testing-library/react"
import { afterAll, expect, suite, test } from "vitest"

suite("counter: utilities for localStorage", { concurrent: false }, () => {
    const counterLS = new CounterLS()

    afterAll(() => {
        cleanup()
    })

    test("should store to localStorage", () => {
        expect(() => {
            counterLS.set(1)
        }).not.toThrow()
    })

    test("should restore from localStorage", () => {
        const count = counterLS.get()

        expect(count.unwrapOr(0)).toBe(1)
    })
})
