import { clone } from "es-toolkit"

interface BEInternalInformation {
    code: string
    message: string
    scope: string
    type: string
}

export type { BEInternalInformation }

export default class BaseError extends Error {
    public readonly internal: BEInternalInformation

    private static makeMessage(code: string): string {
        return `Error with code = "${code}"`
    }

    public constructor(internal: Readonly<BEInternalInformation>) {
        const message = BaseError.makeMessage(clone(internal.code))

        super(message)

        this.name = "Base Error"
        this.internal = internal
    }
}
