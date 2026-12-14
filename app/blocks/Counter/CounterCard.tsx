import { Card } from "@heroui/react"
import type { FunctionComponent, ReactElement } from "react"

interface Props {
    children: Readonly<ReactElement> | Readonly<Readonly<ReactElement>[]>
}

const CounterCard: FunctionComponent<Readonly<Props>> = ({ children }) => {
    return <Card className="counter__card">{children}</Card>
}

export default CounterCard
