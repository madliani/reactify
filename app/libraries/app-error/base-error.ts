interface BEExternalInformation {
    message: string
}

interface BEInternalInformation<Code = string, Scope = string> {
    message: string
    code: Code
    scope: Scope
}

export type { BEExternalInformation, BEInternalInformation }

export default class BaseError extends Error {
    public readonly external: BEExternalInformation
    public readonly internal: BEInternalInformation

    public constructor(
        external: Readonly<BEExternalInformation>,
        internal: Readonly<BEInternalInformation>
    ) {
        const { message } = internal

        super(message)

        this.external = external
        this.internal = internal
    }
}
