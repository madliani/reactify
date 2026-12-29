interface ExternalErrorInformation {
    message: string
}

export default class NotFoundError extends Error {
    public readonly code: 404
    public readonly scope: "app"
    public readonly external: ExternalErrorInformation

    public constructor(
        message: string,
        scope: "app",
        external: Readonly<ExternalErrorInformation>
    ) {
        super(message)

        this.name = "NotFound Error"
        this.code = 404
        this.scope = scope
        this.external = external
    }
}
