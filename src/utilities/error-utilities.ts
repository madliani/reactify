export type Failure = () => void
export type FailureHandler<E = Readonly<Error>> = (error: E) => void

type ErrorWrap<F = Failure, FH = FailureHandler> = (
    failure: F,
    failureHandler: FH
) => void

interface ErrorUtilities {
    wrap: ErrorWrap
}

const errorWrap: ErrorWrap = (failure, failureHandler) => {
    try {
        failure()
    } catch (exception: unknown) {
        const error = exception as Error

        failureHandler(error)
    }
}

const errorUtilities: Readonly<ErrorUtilities> = { wrap: errorWrap }

export default errorUtilities
