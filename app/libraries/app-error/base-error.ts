export interface BEInternalInformation {
    message: string
    code: string
    scope: "app"
}

export interface BEExternalInformation {
    message: string
}

export default class BaseError extends Error {
    public readonly internal: BEInternalInformation
    public readonly external: BEExternalInformation

    public constructor(
        internal: Readonly<BEInternalInformation>,
        external: Readonly<BEExternalInformation>
    ) {
        const { message } = internal

        super(message)

        this.name = "NotFound Error"
        this.internal = internal
        this.external = external
    }
}
