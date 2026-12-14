import { Typography } from "@heroui/react"
import type { FunctionComponent } from "react"

interface Props {
    count: number
}

const CardCount: FunctionComponent<Readonly<Props>> = ({ count }) => {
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
