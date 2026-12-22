import app from "@app/app"
import logger from "@lib/logger"
import type { ReadonlyObject } from "@lib/utility-types"
import { Either, Left, Right } from "purify-ts"

type GetRootElement = () => Either<string, ReadonlyObject<HTMLElement>>

type Main = () => void

const getRootElement: GetRootElement = () => {
    const rootElement = document.getElementById("root")

    if (rootElement === null) {
        return Left('HTMLElement with id = "root" is not found in DOM')
    }

    return Right(rootElement as ReadonlyObject<typeof rootElement>)
}

const main: Main = () => {
    getRootElement().map(app.render).ifLeft(logger.error)
}

window.addEventListener("DOMContentLoaded", main)
