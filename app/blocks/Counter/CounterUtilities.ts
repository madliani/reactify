import { NotFoundError, ParsingError } from "@app/libraries/app-error"
import { Maybe, Result } from "true-myth"
import { err, ok } from "true-myth/result"
import { fromMaybe } from "true-myth/toolbelt"

function setCountToLS(count: number): void {
    localStorage.setItem("count", count.toString())
}

function parseCount(count: string): Result<number, ParsingError> {
    const RADIX = 10
    const parsedCount = parseInt(count, RADIX)

    return ok<number, ParsingError>(parsedCount)
}

function validateCount(count: number): Result<number, ParsingError> {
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

function findCountInLS(): Result<string, NotFoundError> {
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

function getCountFromLS(): Result<number, NotFoundError | ParsingError> {
    const count = findCountInLS()

    switch (count.variant) {
        case "Ok":
            return parseCount(count.value).andThen(validateCount)
        case "Err":
            return err(count.error)
    }
}

const counterUtilities = { getCountFromLS, setCountToLS } as const

export default counterUtilities
