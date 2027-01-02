import CounterLocalStorage from "@app/blocks/Counter/CounterLocalStorage"
import { cleanup } from "@testing-library/react"
import { afterAll, expect, suite, test } from "vitest"

suite("counter: utilities for localStorage", { concurrent: false }, () => {
    afterAll(() => {
        cleanup()
    })

    test("should store to localStorage", () => {
        expect(() => {
            CounterLocalStorage.set(1)
        }).not.toThrow()
    })

    test("should restore from localStorage", () => {
        const count = CounterLocalStorage.get()

        expect(count.unwrapOr(0)).toBe(1)
    })
})
