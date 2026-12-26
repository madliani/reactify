import { Typography } from "@heroui/react"
import type { JSX } from "react"

interface Props {
    count: number
}

function CardCount({ count }: Readonly<Props>): JSX.Element {
    return (
        <Typography
            className="counter__count"
            data-testid="counter__count"
            title={count.toString()}
        >
            {count}
        </Typography>
    )
}

export default CardCount
