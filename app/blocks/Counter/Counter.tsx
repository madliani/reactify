import "@app/blocks/Counter/Counter.tw.css"
import CounterAnnotation from "@app/blocks/Counter/CounterAnnotation"
import CounterCardContent from "@app/blocks/Counter/CounterCardContent"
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

            <Card.Footer>
                <CounterAnnotation />
            </Card.Footer>
        </Card>
    )
}

export default Counter
