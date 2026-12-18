import App from "@app/App"
import logger from "@src/logger/logger"
import type { Failure, FailureHandler } from "@src/utilities/error-utilities"
import errorUtilities from "@src/utilities/error-utilities"
import { createRoot } from "react-dom/client"

type Main = () => void

const failure: Failure = () => {
    const rootElement = document.getElementById("root")

    if (rootElement === null) {
        throw new Error('The HTML element with id = "root" is not found in DOM')
    }

    const root = createRoot(rootElement)

    root.render(<App />)
}

const failureHandler: FailureHandler<Readonly<Error>> = error => {
    logger.error(error)
}

const main: Main = () => {
    errorUtilities.wrap(failure, failureHandler)
}

window.addEventListener("DOMContentLoaded", main)
