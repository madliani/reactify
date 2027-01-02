import { atom } from "nanostores"

interface CounterAtom {
    count: number
}

const INITIAL_COUNTER: Readonly<CounterAtom> = { count: 0 }

const store = atom<CounterAtom>(INITIAL_COUNTER)

function decrement(): void {
    store.set({ count: store.get().count - 1 })
}

function increment(): void {
    store.set({ count: store.get().count + 1 })
}

function reset(): void {
    store.set(INITIAL_COUNTER)
}

const counterAtom = { decrement, increment, reset, store } as const

export default counterAtom
