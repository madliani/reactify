import CardHeader from "@app/blocks/Counter/CardHeader"
import CounterCardContent from "@app/blocks/Counter/CounterCardContent"

import "@app/blocks/Counter/Counter.tw.css"
import CounterCardFooter from "@app/blocks/Counter/CounterCardFooter"
import { Card } from "@heroui/react"
import type { FunctionComponent } from "react"

const Counter: FunctionComponent = () => {
    return (
        <Card className="counter__card">
            <CardHeader />

            <CounterCardContent />

            <CounterCardFooter />
        </Card>
    )
}

export default Counter
