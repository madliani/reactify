import Router from "@app/router/Router"
import logger from "@app/utilities/logger"
import type { ReadonlyObject } from "@app/utilities/utility-types"
import { Either, Maybe } from "purify-ts"
import { createRoot } from "react-dom/client"

type Render = (rootElement: ReadonlyObject<HTMLElement>) => void

type GetRootElement = () => Either<Error, ReadonlyObject<HTMLElement>>
type GetFromDOM = () => ReadonlyObject<HTMLElement> | null
type OnNotFound = () => Error

type Main = () => void

const render: Render = rootElement => {
    const root = createRoot(rootElement as HTMLElement)

    root.render(<Router />)
}

const getRootElement: GetRootElement = () => {
    const getFromDOM: GetFromDOM = () =>
        document.getElementById("root") as ReadonlyObject<HTMLElement> | null

    const onNotFound: OnNotFound = () =>
        new Error('HTMLElement with id = "root" is not found in DOM')

    return Maybe.fromNullable(getFromDOM()).toEither(onNotFound())
}

const main: Main = () => {
    getRootElement().map(render).ifLeft(logger.error)
}

window.addEventListener("DOMContentLoaded", main)
