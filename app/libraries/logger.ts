function logError(error: Readonly<Error>): void {
    console.error(error)
}

const logger = { error: logError } as const

export default logger
