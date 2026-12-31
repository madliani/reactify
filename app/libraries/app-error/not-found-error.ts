import type { BEInternalInformation } from "@app/libraries/app-error/base-error"
import BaseError from "@app/libraries/app-error/base-error"

export default class NotFoundError extends BaseError implements ReferenceError {
    public constructor(internal: Readonly<BEInternalInformation>) {
        super(internal)

        this.name = "NotFound Error"
    }
}
