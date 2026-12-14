import { Card, Link } from "@heroui/react"
import type { FunctionComponent } from "react"

const CardHeader: FunctionComponent = () => (
    <Card.Header>
        <Card.Title>
            <Link
                className="counter__title"
                data-testid="counter__title"
                href="https://github.com/madliani/reactify/"
                rel="noopener noreferrer"
                target="_blank"
            >
                Reactify
            </Link>
        </Card.Title>
    </Card.Header>
)

export default CardHeader
