export type SetCountToLS = (count: number) => void
export type GetCountFromLS = () => number | null

interface CounterUtilities {
    setCountToLS: SetCountToLS
    getCountFromLS: GetCountFromLS
}

const setCountToLS: SetCountToLS = (count: number) => {
    localStorage.setItem("count", count.toString())
}

const getCountFromLS: GetCountFromLS = () => {
    const countItem = localStorage.getItem("count")

    const RADIX = 10,
        countFromLS = countItem ? parseInt(countItem, RADIX) : null

    if (countFromLS !== null && !Number.isNaN(countFromLS)) {
        return countFromLS
    }

    return null
}

const counterUtilities: Readonly<CounterUtilities> = {
    getCountFromLS,
    setCountToLS
}

export default counterUtilities
