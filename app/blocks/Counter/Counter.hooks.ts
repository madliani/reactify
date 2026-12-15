import CounterAtom from "@app/blocks/Counter/Counter.atom"
import CounterUtilities from "@app/blocks/Counter/Counter.utilities"
import { useStore } from "@nanostores/react"
import { type EffectCallback, useEffect } from "react"

export type DecrementCount = () => void
export type IncrementCount = () => void
export type ResetCount = () => void
export type UpdateCount = (count: number) => void

export type Use = () => UseResult
export type UseOnMount = () => void

export interface UseResult {
    count: number
    decrementCount: DecrementCount
    incrementCount: IncrementCount
    isCountZero: boolean
    resetCount: ResetCount
    updateCount: UpdateCount
}

interface CounterHooks {
    use: Use
    useOnMount: UseOnMount
}

const decrementCount: DecrementCount = () => {
    CounterAtom.decrement()
    CounterUtilities.setToLS()
}

const incrementCount: IncrementCount = () => {
    CounterAtom.increment()
    CounterUtilities.setToLS()
}

const resetCount: ResetCount = () => {
    CounterAtom.reset()
    CounterUtilities.setToLS()
}

const updateCount: UpdateCount = (count: number) => {
    CounterAtom.store.set(count)
    CounterUtilities.setToLS()
}

const onMountEffect: EffectCallback = () => {
    const count = CounterUtilities.getFromLS()

    if (count !== null) {
        CounterAtom.store.set(count)
    }
}

const use: Use = () => {
    const count = useStore(CounterAtom.store),
        isCountZero = count === 0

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

const counterHooks: Readonly<CounterHooks> = { use, useOnMount }

export default counterHooks
