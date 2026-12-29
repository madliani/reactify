import type {
    BEExternalInformation as AEExternalInformation,
    BEInternalInformation as AEInternalInformation
} from "@app/libraries/app-error/base-error"
import BaseError from "@app/libraries/app-error/base-error"
import NotFoundError from "@app/libraries/app-error/not-found-error"

export type { AEExternalInformation, AEInternalInformation }

export { BaseError, NotFoundError }
