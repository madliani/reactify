import "@app/blocks/Counter/Counter.tw.css"
import CounterCardContent from "@app/blocks/Counter/CounterCardContent"
import CounterCardFooter from "@app/blocks/Counter/CounterCardFooter"
import CounterTitle from "@app/blocks/Counter/CounterTitle"
import { Card } from "@heroui/react"
import type { FunctionComponent } from "react"

const Counter: FunctionComponent = () => {
    return (
        <Card className="counter__card">
            <Card.Header>
                <Card.Title>
                    <CounterTitle />
                </Card.Title>
            </Card.Header>

            <CounterCardContent />

            <CounterCardFooter />
        </Card>
    )
}

export default Counter
