import CounterAtom from "@app/blocks/Counter/CounterAtom"
import CountLS from "@app/blocks/Counter/CountLS"
import { useStore } from "@nanostores/react"
import { useEffect } from "react"

const countLS = new CountLS()

interface UseResult {
    count: number
    decrementCount: typeof decrementCount
    incrementCount: typeof incrementCount
    isCountZero: boolean
    resetCount: typeof resetCount
    updateCount: typeof updateCount
}

function decrementCount(): void {
    CounterAtom.decrement()
    countLS.set(CounterAtom.store.get())
}

function incrementCount(): void {
    CounterAtom.increment()
    countLS.set(CounterAtom.store.get())
}

function resetCount(): void {
    CounterAtom.reset()
    countLS.set(CounterAtom.store.get())
}

function updateCount(count: number): void {
    CounterAtom.store.set(count)
    countLS.set(CounterAtom.store.get())
}

function onMountEffect(): void {
    const count = countLS.get()

    if (count.isOk) {
        CounterAtom.store.set(count.value)
    }
}

function useCount(): UseResult {
    const count = useStore(CounterAtom.store)
    const isCountZero = count === 0

    return {
        count,
        decrementCount,
        incrementCount,
        isCountZero,
        resetCount,
        updateCount
    }
}

function useOnMount(): void {
    useEffect(onMountEffect, [])
}

const counterHooks = { useCount, useOnMount } as const

export type { UseResult }

export default counterHooks
