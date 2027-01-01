import CounterAtom from "@app/blocks/Counter/CounterAtom"
import CounterUtilities from "@app/blocks/Counter/CounterUtilities"
import { useStore } from "@nanostores/react"
import { type EffectCallback, useEffect } from "react"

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

const decrementCount: DecrementCount = () => {
    CounterAtom.decrement()
    CounterUtilities.setCountToLS(CounterAtom.store.get())
}

const incrementCount: IncrementCount = () => {
    CounterAtom.increment()
    CounterUtilities.setCountToLS(CounterAtom.store.get())
}

const resetCount: ResetCount = () => {
    CounterAtom.reset()
    CounterUtilities.setCountToLS(CounterAtom.store.get())
}

const updateCount: UpdateCount = (count: number) => {
    CounterAtom.store.set(count)
    CounterUtilities.setCountToLS(CounterAtom.store.get())
}

const onMountEffect: EffectCallback = () => {
    const count = CounterUtilities.getCountFromLS()

    if (count.isOk) {
        CounterAtom.store.set(count.value)
    }
}

const useCount: UseCount = () => {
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

const useOnMount: UseOnMount = () => {
    useEffect(onMountEffect, [])
}

const counterHooks: Readonly<CounterHooks> = { useCount, useOnMount }

export type { UseResult }

export default counterHooks
