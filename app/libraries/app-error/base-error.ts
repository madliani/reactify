import { capitalize } from "es-toolkit"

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
        const { code, scope } = internal

        return `${capitalize(scope)} Error with code = "${code}"`
    }

    public constructor(internal: Readonly<BEInternalInformation>) {
        const message = BaseError.makeMessage(internal)

        super(message)

        this.name = "Base Error"
        this.internal = internal
    }
}
