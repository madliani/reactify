import type { FunctionComponent } from "react"

import "@app/blocks/Counter/Counter.tw.css"
import CounterHooks from "./Counter.hooks"
import CounterView from "./Counter.view"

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
