import CardFooter from "@app/blocks/Counter/CardFooter"
import CardHeader from "@app/blocks/Counter/CardHeader"

import "@app/blocks/Counter/Counter.tw.css"
import CounterCardContent from "@app/blocks/Counter/CounterCardContent"
import { Card } from "@heroui/react"
import type { FunctionComponent } from "react"

const Counter: FunctionComponent = () => {
    return (
        <Card className="counter__card">
            <CardHeader />

            <CounterCardContent />

            <CardFooter />
        </Card>
    )
}

export default Counter
