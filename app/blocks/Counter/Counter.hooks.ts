import CounterAtom from "@app/blocks/Counter/Counter.atom"
import { useStore } from "@nanostores/react"
import { type EffectCallback, useEffect } from "react"

export type SetToLS = () => void
export type GetFromLS = () => number | null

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

const setToLS: SetToLS = () => {
    localStorage.setItem("count", CounterAtom.store.get().toString())
}

const getFromLS: GetFromLS = () => {
    const countItem = localStorage.getItem("count")

    const RADIX = 10,
        countFromLS = countItem ? parseInt(countItem, RADIX) : null

    if (countFromLS !== null && !Number.isNaN(countFromLS)) {
        return countFromLS
    }

    return null
}

const decrementCount: DecrementCount = () => {
    CounterAtom.decrement()
    setToLS()
}

const incrementCount: IncrementCount = () => {
    CounterAtom.increment()
    setToLS()
}

const resetCount: ResetCount = () => {
    CounterAtom.reset()
    setToLS()
}

const updateCount: UpdateCount = (count: number) => {
    CounterAtom.store.set(count)
    setToLS()
}

const onMountEffect: EffectCallback = () => {
    const count = getFromLS()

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
