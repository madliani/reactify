type LogError = (error: Readonly<Error | string>) => void

interface Logger {
    error: LogError
}

const logError: LogError = error => {
    console.error(error)
}

const logger: Readonly<Logger> = { error: logError }

export default logger
