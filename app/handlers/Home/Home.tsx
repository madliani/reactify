import Counter from "@app/blocks/Counter/Counter"

import "@app/handlers/Home/Home.tw.css"
import Template from "@app/templates/Template/Template"
import type { JSX } from "react/jsx-runtime"

function Home(): JSX.Element {
    return (
        <Template>
            <main className="home__main">
                <Counter />
            </main>
        </Template>
    )
}

export default Home
