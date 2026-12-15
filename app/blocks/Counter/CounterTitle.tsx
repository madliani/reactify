import { Link } from "@heroui/react"
import type { FunctionComponent } from "react"

const CounterTitle: FunctionComponent = () => (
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

export default CounterTitle
