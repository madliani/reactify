import CounterHooks from "./Counter.hooks"

import "@app/blocks/Counter/Counter.tw.css"
import CounterView from "./Counter.view"

const Counter = () => {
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
