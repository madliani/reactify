import CounterAtom from "@app/blocks/Counter/CounterAtom"
import CounterLocalStorage from "@app/blocks/Counter/CounterLocalStorage"
import { useStore } from "@nanostores/react"
import { useEffect } from "react"

const counterLocalStorage = new CounterLocalStorage()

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
    counterLocalStorage.set(CounterAtom.store.get().count)
}

function incrementCount(): void {
    CounterAtom.increment()
    counterLocalStorage.set(CounterAtom.store.get().count)
}

function resetCount(): void {
    CounterAtom.reset()
    counterLocalStorage.set(CounterAtom.store.get().count)
}

function updateCount(count: number): void {
    CounterAtom.store.set({ count })
    counterLocalStorage.set(CounterAtom.store.get().count)
}

function onMountEffect(): void {
    const count = counterLocalStorage.get()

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
