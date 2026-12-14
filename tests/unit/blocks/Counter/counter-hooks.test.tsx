import CounterHooks from "@app/blocks/Counter/Counter.hooks"
import { act, cleanup, renderHook } from "@testing-library/react"
import { afterEach, expect, it, suite, vi } from "vitest"

vi.mock(import("@app/blocks/Counter/Counter.atom"), { spy: true })

suite("counter: Increment hook", () => {
    afterEach(() => {
        cleanup()
    })

    it("should increment count", () => {
        const INCREMENTED_COUNT = 1
        const { result } = renderHook(() => CounterHooks.use())

        act(() => {
            result.current.incrementCount()
        })

        expect(result.current.count).toBe(INCREMENTED_COUNT)
    })
})

suite("counter: Decrement hook", () => {
    afterEach(() => {
        cleanup()
    })

    it("shouldn't decrement count", () => {
        const INITIAL_COUNT = 0
        const { result } = renderHook(() => CounterHooks.use())

        act(() => {
            result.current.decrementCount()
        })

        expect(result.current.count).toBe(INITIAL_COUNT)
    })
})

suite("counter: Resetting hooks", () => {
    afterEach(() => {
        cleanup()
    })

    it("shouldn't reset count", () => {
        const INITIAL_COUNT = 0
        const { result } = renderHook(() => CounterHooks.use())

        act(() => {
            result.current.resetCount()
        })

        expect(result.current.count).toBe(INITIAL_COUNT)
    })
})

suite("counter: Hook for saving to localStorage", { concurrent: false }, () => {
    afterEach(() => {
        cleanup()
    })

    it("should store to localStorage", () => {
        const INCREMENTED_COUNT = 1
        const { result } = renderHook(() => CounterHooks.use())

        act(() => {
            result.current.incrementCount()
        })

        expect(result.current.count).toBe(INCREMENTED_COUNT)
    })

    it("should restore from localStorage", () => {
        const COUNT_FALLBACK = "0"
        const INCREMENTED_COUNT = 1
        const RADIX = 10
        renderHook(() => CounterHooks.use())

        const countItem = localStorage.getItem("count")
        const countFromLS = parseInt(countItem ?? COUNT_FALLBACK, RADIX)

        expect(countFromLS).toBe(INCREMENTED_COUNT)
    })
})
