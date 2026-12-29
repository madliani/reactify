interface InternalErrorInformation {
    message: string
    code: string
    scope: "app"
}

interface ExternalErrorInformation {
    message: string
}

export default class BaseError extends Error {
    public readonly internal: InternalErrorInformation
    public readonly external: ExternalErrorInformation

    public constructor(
        internal: Readonly<InternalErrorInformation>,
        external: Readonly<ExternalErrorInformation>
    ) {
        const { message } = internal

        super(message)

        this.name = "NotFound Error"
        this.internal = internal
        this.external = external
    }
}
