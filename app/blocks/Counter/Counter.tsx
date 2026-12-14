import CounterHooks from "@app/blocks/Counter/Counter.hooks"
import CounterView from "@app/blocks/Counter/Counter.view"

import "@app/blocks/Counter/Counter.tw.css"
import type { FunctionComponent } from "react"

const Counter: FunctionComponent = () => {
    const { count, decrementCount, incrementCount, isCountZero, resetCount } =
        CounterHooks.use()

    CounterHooks.useOnMount()

    return (
        <CounterView
            count={count}
            decrementCount={decrementCount}
            incrementCount={incrementCount}
            isCounterZero={isCountZero}
            resetCount={resetCount}
        />
    )
}

export default Counter
