import Counter from "@app/blocks/Counter/Counter"

import "@app/handlers/Home/Home.tw.css"
import Template from "@app/templates/Template/Template"
import type { FunctionComponent } from "react"

const Home: FunctionComponent = () => (
    <Template>
        <main className="home__main">
            <Counter />
        </main>
    </Template>
)

export default Home
