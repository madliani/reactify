import Router from "@app/router/Router"
import logger from "@app/utilities/logger"
import type { DeepReadonly } from "@app/utilities/utility-types"
import { Either, Maybe } from "purify-ts"
import { createRoot } from "react-dom/client"

function render(rootElement: DeepReadonly<HTMLElement>): void {
    const root = createRoot(rootElement as HTMLElement)

    root.render(<Router />)
}

function getRootElement(): Either<Error, DeepReadonly<HTMLElement>> {
    const getFromDOM = (): DeepReadonly<HTMLElement> | null =>
        document.getElementById("root") as DeepReadonly<HTMLElement> | null

    const onNotFound = (): Error =>
        new Error('HTMLElement with id = "root" is not found in DOM')

    return Maybe.fromNullable(getFromDOM()).toEither(onNotFound())
}

function main(): void {
    getRootElement().map(render).ifLeft(logger.error)
}

window.addEventListener("DOMContentLoaded", main)
