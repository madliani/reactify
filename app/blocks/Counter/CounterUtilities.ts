import { NotFoundError, ParsingError } from "@app/libraries/app-error"
import { Maybe, Result } from "true-myth"
import { fromMaybe } from "true-myth/toolbelt"

function setCountToLS(count: number): void {
    localStorage.setItem("count", count.toString())
}

function parseCount(count: string): number {
    const RADIX = 10

    return parseInt(count, RADIX)
}

function validateCount(count: number): Result<number, ParsingError> {
    const validatedCountOrNull = Number.isNaN(count) ? null : count
    const validatedCount = Maybe.of(validatedCountOrNull)
    const error = new ParsingError({
        code: "RE003",
        message: "Count isn't number",
        scope: "counter",
        type: "parsing"
    })

    return fromMaybe<number, ParsingError>(error)(validatedCount)
}

function findCountInLS(): Result<string, NotFoundError> {
    const countOrNull = localStorage.getItem("count")
    const count = Maybe.of(countOrNull)
    const error = new NotFoundError({
        code: "RE002",
        message: "Count isn't found in localStorage",
        scope: "counter",
        type: "parsing"
    })

    return fromMaybe<string, NotFoundError>(error)(count)
}

function getCountFromLS(): Result<number, NotFoundError | ParsingError> {
    return findCountInLS().map(parseCount).andThen(validateCount)
}

const counterUtilities = { getCountFromLS, setCountToLS } as const

export default counterUtilities
