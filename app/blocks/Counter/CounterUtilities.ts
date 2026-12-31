import { NotFoundError, ParsingError } from "@app/libraries/app-error"
import { Maybe, Result } from "true-myth"
import { err, ok } from "true-myth/result"
import { fromMaybe } from "true-myth/toolbelt"

type SetCountToLS = (count: number) => void
type ParseCount = (count: string) => Result<number, ParsingError>
type ValidateCount = (count: number) => Result<number, ParsingError>
type SafeParseCount = (count: string) => Result<number, ParsingError>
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
    const parsedCount = parseInt(count, RADIX)

    return ok<number, ParsingError>(parsedCount)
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

    return fromMaybe<number, ParsingError>(error)(validatedCount)
}

const safeParseCount: SafeParseCount = count => {
    return parseCount(count).andThen(validateCount)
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

    return fromMaybe<string, NotFoundError>(error)(count)
}

const getCountFromLS: GetCountFromLS = () => {
    const count = findCountInLS()

    switch (count.variant) {
        case "Ok":
            return safeParseCount(count.value)
        case "Err":
            return err(count.error)
    }
}

const counterUtilities: Readonly<CounterUtilities> = {
    getCountFromLS,
    setCountToLS
}

export default counterUtilities
