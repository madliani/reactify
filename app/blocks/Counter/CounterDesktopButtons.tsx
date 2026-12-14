import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button, ButtonGroup } from "@heroui/react"
import type { FunctionComponent } from "react"

interface Props {
    decrementCount: () => void
    incrementCount: () => void
    isCountZero: boolean
}

const CardDesktopButtons: FunctionComponent<Readonly<Props>> = ({
    decrementCount,
    incrementCount,
    isCountZero
}) => {
    return (
        <ButtonGroup
            className="counter__btn-group--desktop"
            orientation="horizontal"
        >
            <Button
                className="counter__btn"
                data-testid="counter__inc-btn"
                onClick={incrementCount}
                variant="primary"
            >
                <FontAwesomeIcon icon={faPlus} />
            </Button>

            <Button
                className="counter__btn"
                data-testid="counter__dec-btn"
                isDisabled={isCountZero}
                onClick={decrementCount}
                variant="secondary"
            >
                <FontAwesomeIcon icon={faMinus} />
            </Button>
        </ButtonGroup>
    )
}

export default CardDesktopButtons
