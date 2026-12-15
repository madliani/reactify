import { Button } from "@heroui/react"
import type { FunctionComponent } from "react"

interface Props {
    resetCount: () => void
}

const CounterResetButton: FunctionComponent<Readonly<Props>> = ({
    resetCount
}) => {
    return (
        <Button
            className="counter__btn"
            data-testid="counter__resetting-btn"
            onClick={resetCount}
            variant="danger"
        >
            Reset
        </Button>
    )
}

export default CounterResetButton
