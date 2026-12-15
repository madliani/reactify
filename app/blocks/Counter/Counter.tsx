import counterHooks from "@app/blocks/Counter/Counter.hooks"

import "@app/blocks/Counter/Counter.tw.css"
import CounterAttribution from "@app/blocks/Counter/CounterAttribution"
import CounterCount from "@app/blocks/Counter/CounterCount"
import CardDesktopButtons from "@app/blocks/Counter/CounterDesktopButtons"
import CounterMobileButtons from "@app/blocks/Counter/CounterMobileButtons"
import CounterResettingButton from "@app/blocks/Counter/CounterResettingButton"
import CounterTitle from "@app/blocks/Counter/CounterTitle"
import { Card } from "@heroui/react"
import type { FunctionComponent } from "react"

const Counter: FunctionComponent = () => {
    const { count, decrementCount, incrementCount, isCountZero, resetCount } =
        counterHooks.useCount()

    counterHooks.useOnMount()

    return (
        <Card className="counter__card">
            <Card.Header>
                <Card.Title>
                    <CounterTitle />
                </Card.Title>
            </Card.Header>

            <Card.Content className="counter__content">
                <CounterCount count={count} />

                <CounterMobileButtons
                    decrementCount={decrementCount}
                    incrementCount={incrementCount}
                    isCountZero={isCountZero}
                />

                <CardDesktopButtons
                    decrementCount={decrementCount}
                    incrementCount={incrementCount}
                    isCountZero={isCountZero}
                />

                <CounterResettingButton resetCount={resetCount} />
            </Card.Content>

            <Card.Footer>
                <CounterAttribution />
            </Card.Footer>
        </Card>
    )
}

export default Counter
