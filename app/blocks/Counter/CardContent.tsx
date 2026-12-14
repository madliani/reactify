import CounterHooks from "@app/blocks/Counter/Counter.hooks"
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Button, ButtonGroup, Card, Typography } from "@heroui/react"
import type { FunctionComponent } from "react"

const CardContent: FunctionComponent = () => {
    const { count, decrementCount, incrementCount, isCountZero, resetCount } =
        CounterHooks.use()

    CounterHooks.useOnMount()

    return (
        <Card.Content className="counter__content">
            <Typography
                className="counter__count"
                data-testid="counter__count"
                title={count.toString()}
            >
                {count}
            </Typography>

            <ButtonGroup
                className="counter__btn-group--mobile"
                orientation="vertical"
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

            <Button
                className="counter__btn"
                data-testid="counter__reset-btn"
                onClick={resetCount}
                variant="danger"
            >
                Reset
            </Button>
        </Card.Content>
    )
}

export default CardContent
