interface Logger {
    error: (error: Readonly<Error>) => void
}

function logError(error: Readonly<Error>): void {
    console.error(error)
}

const logger: Readonly<Logger> = { error: logError }

export default logger
