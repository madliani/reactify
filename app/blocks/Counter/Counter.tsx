import "@app/blocks/Counter/Counter.tw.css"
import CounterCard from "@app/blocks/Counter/CounterCard"
import CounterCardContent from "@app/blocks/Counter/CounterCardContent"
import CounterCardFooter from "@app/blocks/Counter/CounterCardFooter"
import CounterCardHeader from "@app/blocks/Counter/CounterCardHeader"
import type { FunctionComponent } from "react"

const Counter: FunctionComponent = () => {
    return (
        <CounterCard>
            <CounterCardHeader />

            <CounterCardContent />

            <CounterCardFooter />
        </CounterCard>
    )
}

export default Counter
