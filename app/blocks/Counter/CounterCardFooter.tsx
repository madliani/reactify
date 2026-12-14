import { Card, Link } from "@heroui/react"
import type { FunctionComponent } from "react"

const CardFooter: FunctionComponent = () => (
    <Card.Footer>
        <Link
            className="counter__annotation"
            data-testid="counter__attribution"
            href="https://github.com/madliani/"
            rel="noopener noreferrer"
            target="_blank"
        >
            @madliani
        </Link>
    </Card.Footer>
)

export default CardFooter
