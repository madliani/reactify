import { ParsingError } from "@app/libraries/app-error"
import { Maybe, Result } from "true-myth"
import { err, ok } from "true-myth/result"

type SetCountToLS = (count: number) => void
type ParseCount = (count: string) => number
type ValidateCount = (count: string) => Maybe<string>
type GetCountFromLS = () => Result<number, ParsingError>

interface CounterUtilities {
    setCountToLS: SetCountToLS
    getCountFromLS: GetCountFromLS
}

const setCountToLS: SetCountToLS = (count: number) => {
    localStorage.setItem("count", count.toString())
}

const parseCount: ParseCount = count => {
    const RADIX = 10

    return parseInt(count, RADIX)
}

const validateCount: ValidateCount = count => {
    const validatedCount = Number.isNaN(count) ? null : count

    return Maybe.of(validatedCount)
}

const getCountFromLS: GetCountFromLS = () => {
    const countFromLS = localStorage.getItem("count")
    const count = Maybe.of(countFromLS).andThen(validateCount).map(parseCount)
    const error = new ParsingError({
        code: "CS002",
        message: "Count isn't found in localStorage or isn't number",
        scope: "counter",
        type: "parsing"
    })

    switch (count.variant) {
        case "Just":
            return ok(count.value)
        case "Nothing":
            return err(error)
    }
}

const counterUtilities: Readonly<CounterUtilities> = {
    getCountFromLS,
    setCountToLS
}

export default counterUtilities
