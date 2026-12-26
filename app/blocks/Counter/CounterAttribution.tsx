import { Link } from "@heroui/react"
import type { JSX } from "react"

function CounterAttribution(): JSX.Element {
    return (
        <Link
            className="counter__annotation"
            data-testid="counter__attribution"
            href="https://github.com/madliani/"
            rel="noopener noreferrer"
            target="_blank"
        >
            @madliani
        </Link>
    )
}

export default CounterAttribution
