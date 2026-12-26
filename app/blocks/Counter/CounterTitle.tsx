import { Link } from "@heroui/react"
import type { JSX } from "react"

function CounterTitle(): JSX.Element {
    return (
        <Link
            className="counter__title"
            data-testid="counter__title"
            href="https://github.com/madliani/reactify/"
            rel="noopener noreferrer"
            target="_blank"
        >
            Reactify
        </Link>
    )
}

export default CounterTitle
