import { atom } from "nanostores"

const INITIAL_COUNT = 0
const store = atom<number>(INITIAL_COUNT)

function decrement(): void {
    store.set(store.get() - 1)
}

function increment(): void {
    store.set(store.get() + 1)
}

function reset(): void {
    store.set(INITIAL_COUNT)
}

const counterAtom = { decrement, increment, reset, store } as const

export default counterAtom
