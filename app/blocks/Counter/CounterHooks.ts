import CounterAtom from "@app/blocks/Counter/CounterAtom"
import CounterUtilities from "@app/blocks/Counter/CounterUtilities"
import { useStore } from "@nanostores/react"
import { useEffect } from "react"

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
    CounterUtilities.setCountToLS(CounterAtom.store.get())
}

function incrementCount(): void {
    CounterAtom.increment()
    CounterUtilities.setCountToLS(CounterAtom.store.get())
}

function resetCount(): void {
    CounterAtom.reset()
    CounterUtilities.setCountToLS(CounterAtom.store.get())
}

function updateCount(count: number): void {
    CounterAtom.store.set(count)
    CounterUtilities.setCountToLS(CounterAtom.store.get())
}

function onMountEffect(): void {
    const count = CounterUtilities.getCountFromLS()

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
