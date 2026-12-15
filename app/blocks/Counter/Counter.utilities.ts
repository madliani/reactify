import CounterAtom from "@app/blocks/Counter/Counter.atom"

export type SetToLS = () => void
export type GetFromLS = () => number | null

interface CounterUtilities {
    setToLS: SetToLS
    getFromLS: GetFromLS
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

const counterUtilities: Readonly<CounterUtilities> = { getFromLS, setToLS }

export default counterUtilities
