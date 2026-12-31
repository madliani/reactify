import type { BEInternalInformation } from "@app/libraries/app-error/base-error"
import BaseError from "@app/libraries/app-error/base-error"

export default class ParsingError
    extends BaseError
    implements SyntaxError, TypeError
{
    public constructor(internal: Readonly<BEInternalInformation>) {
        super(internal)

        this.name = "Parsing Error"
    }
}
