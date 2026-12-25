import Router from "@app/router/Router"
import logger from "@app/utilities/logger"
import NotFoundError from "@app/utilities/not-found-error"
import type { DeepReadonly } from "@app/utilities/utility-types"
import { createRoot } from "react-dom/client"
import { Maybe, Result } from "true-myth"
import { err, ok } from "true-myth/result"

function getRootElement(): Result<DeepReadonly<HTMLElement>, NotFoundError> {
    const rootElementFromDOM = document.getElementById(
        "root"
    ) as DeepReadonly<HTMLElement> | null
    const notFoundError = new NotFoundError(
        'HTMLElement with id = "root" is not found in DOM'
    )

    const rootElement = Maybe.of(rootElementFromDOM)

    switch (rootElement.variant) {
        case "Just": {
            return ok(rootElement.value)
        }
        case "Nothing": {
            return err(notFoundError)
        }
    }
}

function render(rootElement: DeepReadonly<HTMLElement>): void {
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
