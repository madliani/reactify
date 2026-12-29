import type {
    BEExternalInformation,
    BEInternalInformation
} from "@app/libraries/app-error/base-error"
import BaseError from "@app/libraries/app-error/base-error"

export default class NotFoundError extends BaseError {
    public constructor(
        internal: Readonly<BEInternalInformation>,
        external: Readonly<BEExternalInformation>
    ) {
        super(internal, external)

        this.name = "NotFound Error"
    }
}
