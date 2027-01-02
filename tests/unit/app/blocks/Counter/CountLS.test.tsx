import CountLS from "@app/blocks/Counter/CountLS"
import { cleanup } from "@testing-library/react"
import { afterAll, expect, suite, test } from "vitest"

suite("counter: utilities for localStorage", { concurrent: false }, () => {
    const countLS = new CountLS()

    afterAll(() => {
        cleanup()
    })

    test("should store to localStorage", () => {
        expect(() => {
            countLS.set(1)
        }).not.toThrow()
    })

    test("should restore from localStorage", () => {
        const count = countLS.get()

        expect(count.unwrapOr(0)).toBe(1)
    })
})
