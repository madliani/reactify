import type {
    BEExternalInformation,
    BEInternalInformation
} from "@app/libraries/app-error/base-error"
import BaseError from "@app/libraries/app-error/base-error"

export default class NotFoundError extends BaseError {
    public constructor(
        external: Readonly<BEExternalInformation>,
        internal: Readonly<BEInternalInformation>
    ) {
        super(external, internal)

        this.name = "NotFound Error"
    }
}
