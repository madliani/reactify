import type { DeepReadonly } from "@app/libraries/deep-readonly"
import logger from "@app/libraries/logger"
import NotFoundError from "@app/libraries/not-found-error"
import Router from "@app/router/Router"
import { createRoot } from "react-dom/client"
import { Maybe, Result } from "true-myth"
import { err, ok } from "true-myth/result"

type ReadonlyHTMLElement = DeepReadonly<HTMLElement>
type RootElementResult = Result<ReadonlyHTMLElement, NotFoundError>

function getRootElement(): RootElementResult {
    const rootElementOrNull = document.getElementById(
        "root"
    ) as ReadonlyHTMLElement | null
    const notFoundError = new NotFoundError(
        {
            code: "CS001",
            message: 'HTMLElement with id = "root" is not found in DOM',
            scope: "app"
        },
        { message: "Client-Side Error #CS001" }
    )

    const rootElement = Maybe.of(rootElementOrNull)

    switch (rootElement.variant) {
        case "Just": {
            return ok(rootElement.value)
        }
        case "Nothing": {
            return err(notFoundError)
        }
    }
}

function render(rootElement: ReadonlyHTMLElement): void {
    const root = createRoot(rootElement as HTMLElement)

    root.render(<Router />)
}

function main(): void {
    const rootElement = getRootElement()

    switch (rootElement.variant) {
        case "Ok": {
            render(rootElement.value)
            return
        }
        case "Err": {
            logger.error(rootElement.error)
        }
    }
}

window.addEventListener("DOMContentLoaded", main)
