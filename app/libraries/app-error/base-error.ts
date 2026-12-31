interface BEInternalInformation {
    code: string
    message: string
    scope: string
    type: string
}

export type { BEInternalInformation }

export default class BaseError extends Error {
    public readonly internal: BEInternalInformation

    private static makeMessage(
        internal: Readonly<BEInternalInformation>
    ): string {
        return `Error with code = "${internal.code}"`
    }

    public constructor(internal: Readonly<BEInternalInformation>) {
        const message = BaseError.makeMessage(internal)

        super(message)

        this.name = "Base Error"
        this.internal = internal
    }
}
