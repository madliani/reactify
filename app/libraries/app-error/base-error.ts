interface BEInternalInformation<Code = string, Scope = string> {
    message: string
    code: Code
    scope: Scope
}

interface BEExternalInformation {
    message: string
}

export type { BEExternalInformation, BEInternalInformation }

export default class BaseError extends Error {
    public readonly internal: BEInternalInformation
    public readonly external: BEExternalInformation

    public constructor(
        internal: Readonly<BEInternalInformation>,
        external: Readonly<BEExternalInformation>
    ) {
        const { message } = internal

        super(message)

        this.internal = internal
        this.external = external
    }
}
