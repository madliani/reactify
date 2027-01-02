import CounterAtom from "@app/blocks/Counter/CounterAtom"
import CounterLocalStorage from "@app/blocks/Counter/CounterLocalStorage"
import { useStore } from "@nanostores/react"
import { useEffect } from "react"

interface UseResult {
    count: number
    decrementCount: typeof decrementCount
    incrementCount: typeof incrementCount
    isCountZero: boolean
    resetCount: typeof resetCount
}

function decrementCount(): void {
    const { count } = CounterAtom.store.get()

    CounterAtom.decrement()
    CounterLocalStorage.set(count)
}

function incrementCount(): void {
    const { count } = CounterAtom.store.get()

    CounterAtom.increment()
    CounterLocalStorage.set(count)
}

function resetCount(): void {
    const { count } = CounterAtom.store.get()

    CounterAtom.reset()
    CounterLocalStorage.set(count)
}

function onMountEffect(): void {
    const count = CounterLocalStorage.get()

    if (count.isOk) {
        CounterAtom.store.set({ count: count.value })
    }
}

function useCount(): UseResult {
    const counter = useStore(CounterAtom.store)
    const isCountZero = counter.count === 0

    return {
        count: counter.count,
        decrementCount,
        incrementCount,
        isCountZero,
        resetCount
    }
}

function useOnMount(): void {
    useEffect(onMountEffect, [])
}

const counterHooks = { useCount, useOnMount } as const

export type { UseResult }

export default counterHooks
