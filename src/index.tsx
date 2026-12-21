import App from "@app/App"
import logger from "@lib/logger"
import type { ReadonlyObject } from "@lib/utility-types"
import { Either, Left, Right } from "purify-ts"
import { createRoot } from "react-dom/client"

type GetRootElement = () => Either<Error, ReadonlyObject<HTMLElement>>
type RenderApp = (rootElement: ReadonlyObject<HTMLElement>) => void
type LogError = (error: Readonly<Error>) => void

type Main = () => void

const getRootElement: GetRootElement = () => {
    const rootElement = document.getElementById("root")

    if (rootElement === null) {
        return Left(
            new Error('HTMLElement with id = "root" is not found in DOM')
        )
    }

    return Right(rootElement as ReadonlyObject<typeof rootElement>)
}

const renderApp: RenderApp = rootElement => {
    const root = createRoot(rootElement as HTMLElement)

    root.render(<App />)
}

const logError: LogError = error => {
    logger.error(error)
}

const main: Main = () => {
    getRootElement().map(renderApp).ifLeft(logError)
}

window.addEventListener("DOMContentLoaded", main)
