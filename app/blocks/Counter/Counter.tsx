import "@app/blocks/Counter/Counter.tw.css"
import CardContent from "@app/blocks/Counter/CardContent"
import CardFooter from "@app/blocks/Counter/CardFooter"
import CardHeader from "@app/blocks/Counter/CardHeader"
import { Card } from "@heroui/react"
import type { FunctionComponent } from "react"

const Counter: FunctionComponent = () => {
    return (
        <Card className="counter__card">
            <CardHeader />

            <CardContent />

            <CardFooter />
        </Card>
    )
}

export default Counter
