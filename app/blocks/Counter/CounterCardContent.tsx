import CounterHooks from "@app/blocks/Counter/Counter.hooks"
import CounterCount from "@app/blocks/Counter/CounterCount"
import CardDesktopButtons from "@app/blocks/Counter/CounterDesktopButtons"
import CounterMobileButtons from "@app/blocks/Counter/CounterMobileButtons"
import CounterResetButton from "@app/blocks/Counter/CounterResetButton"
import { Card } from "@heroui/react"
import type { FunctionComponent } from "react"

const CardContent: FunctionComponent = () => {
    const { count, decrementCount, incrementCount, isCountZero, resetCount } =
        CounterHooks.useCount()

    CounterHooks.useOnMount()

    return (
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

            <CounterResetButton resetCount={resetCount} />
        </Card.Content>
    )
}

export default CardContent
