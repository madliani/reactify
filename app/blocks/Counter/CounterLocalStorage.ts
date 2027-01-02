import { NotFoundError, ParsingError } from "@app/libraries/app-error"
import SafeLS from "@app/libraries/safe-csp"
import { Maybe, Result } from "true-myth"
import { fromMaybe } from "true-myth/toolbelt"

function parse(count: string): number {
    const RADIX = 10

    return parseInt(count, RADIX)
}

function validate(count: number): Result<number, ParsingError> {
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

class CounterLocalStorage {
    public readonly safeLS = new SafeLS("counter")

    public set(count: number): void {
        this.safeLS.set(count)
    }

    public find(): Result<string, NotFoundError> {
        const count = this.safeLS.get()
        const error = new NotFoundError({
            code: "RE002",
            message: "Count isn't found in localStorage",
            scope: "counter",
            type: "parsing"
        })

        return fromMaybe<string, NotFoundError>(error)(count)
    }

    public get(): Result<number, NotFoundError | ParsingError> {
        return this.find().map(parse).andThen(validate)
    }
}

const counterLocalStorage = new CounterLocalStorage()

export default counterLocalStorage
