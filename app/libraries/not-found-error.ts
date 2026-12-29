import type {
    AEExternalInformation,
    AEInternalInformation
} from "@app/libraries/app-error"
import AppError from "@app/libraries/app-error"

export default class NotFoundError extends AppError {
    public constructor(
        internal: Readonly<AEInternalInformation>,
        external: Readonly<AEExternalInformation>
    ) {
        super(internal, external)

        this.name = "NotFound Error"
    }
}
