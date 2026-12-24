import app from "@app/app"
import logger from "@lib/logger"
import type { ReadonlyObject } from "@lib/utility-types"
import { Either, Maybe } from "purify-ts"

type GetRootElement = () => Either<Error, ReadonlyObject<HTMLElement>>
type GetFromDOM = () => ReadonlyObject<HTMLElement> | null
type OnNotFound = () => Error

type Main = () => void

const getRootElement: GetRootElement = () => {
    const getFromDOM: GetFromDOM = () =>
        document.getElementById("root") as ReadonlyObject<HTMLElement> | null

    const onNotFound: OnNotFound = () =>
        new Error('HTMLElement with id = "root" is not found in DOM')

    return Maybe.fromNullable(getFromDOM()).toEither(onNotFound())
}

const main: Main = () => {
    getRootElement().map(app.render).ifLeft(logger.error)
}

window.addEventListener("DOMContentLoaded", main)
