import { Link } from "@heroui/react"
import type { FunctionComponent } from "react"

const CounterAttribution: FunctionComponent = () => (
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

export default CounterAttribution
