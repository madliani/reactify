import CounterAtom from "@app/blocks/Counter/CounterAtom"
import CounterUtilities from "@app/blocks/Counter/CounterUtilities"
import { useStore } from "@nanostores/react"
import { useEffect } from "react"

type DecrementCount = () => void
type IncrementCount = () => void
type ResetCount = () => void
type UpdateCount = (count: number) => void

type UseCount = () => UseResult
type UseOnMount = () => void

interface UseResult {
    count: number
    decrementCount: DecrementCount
    incrementCount: IncrementCount
    isCountZero: boolean
    resetCount: ResetCount
    updateCount: UpdateCount
}

interface CounterHooks {
    useCount: UseCount
    useOnMount: UseOnMount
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

const counterHooks: Readonly<CounterHooks> = { useCount, useOnMount }

export type { UseResult }

export default counterHooks
