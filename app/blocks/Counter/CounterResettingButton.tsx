import { Button } from "@heroui/react"
import type { JSX } from "react"

interface Props {
    resetCount: () => void
}

function CounterResetButton({ resetCount }: Readonly<Props>): JSX.Element {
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
