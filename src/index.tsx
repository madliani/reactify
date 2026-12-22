import app from "@app/app"
import logger from "@lib/logger"
import type { ReadonlyObject } from "@lib/utility-types"
import { Maybe } from "purify-ts"

type GetRootElement = () => ReadonlyObject<HTMLElement> | null
type OnRootElementNotFound = () => Error

type Main = () => void

const getRootElement: GetRootElement = () =>
    document.getElementById("root") as ReadonlyObject<HTMLElement> | null

const onRootElementNotFound: OnRootElementNotFound = () =>
    new Error('HTMLElement with id = "root" is not found in DOM')

const main: Main = () => {
    Maybe.fromNullable(getRootElement())
        .toEither(onRootElementNotFound())
        .map(app.render)
        .ifLeft(logger.error)
}

window.addEventListener("DOMContentLoaded", main)
