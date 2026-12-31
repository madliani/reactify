import { NotFoundError, ParsingError } from "@app/libraries/app-error"
import { Maybe, Result } from "true-myth"
import { err, ok } from "true-myth/result"

type SetCountToLS = (count: number) => void
type ParseCount = (count: string) => number
type ValidateCount = (count: string) => Result<string, ParsingError>
type FindCountFromLS = () => Result<string, NotFoundError>
type GetCountFromLS = () => Result<number, NotFoundError | ParsingError>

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
    const validatedCountOrNull = Number.isNaN(count) ? null : count
    const validatedCount = Maybe.of(validatedCountOrNull)
    const error = new ParsingError({
        code: "CS003",
        message: "Count isn't number",
        scope: "counter",
        type: "parsing"
    })

    switch (validatedCount.variant) {
        case "Just":
            return ok(validatedCount.value)
        case "Nothing":
            return err(error)
    }
}

const findCountInLS: FindCountFromLS = () => {
    const countOrNull = localStorage.getItem("count")
    const count = Maybe.of(countOrNull)
    const error = new NotFoundError({
        code: "CS002",
        message: "Count isn't found in localStorage",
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

const getCountFromLS: GetCountFromLS = () => {
    const count = findCountInLS()

    switch (count.variant) {
        case "Ok":
            return validateCount(count.value).map(parseCount)
        case "Err":
            return err(count.error)
    }
}

const counterUtilities: Readonly<CounterUtilities> = {
    getCountFromLS,
    setCountToLS
}

export default counterUtilities
