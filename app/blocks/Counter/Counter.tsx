import CounterCardContent from "@app/blocks/Counter/CounterCardContent"
import CounterCardFooter from "@app/blocks/Counter/CounterCardFooter"

import "@app/blocks/Counter/Counter.tw.css"
import CounterCardHeader from "@app/blocks/Counter/CounterCardHeader"
import { Card } from "@heroui/react"
import type { FunctionComponent } from "react"

const Counter: FunctionComponent = () => {
    return (
        <Card className="counter__card">
            <CounterCardHeader />

            <CounterCardContent />

            <CounterCardFooter />
        </Card>
    )
}

export default Counter
