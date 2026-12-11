import Counter from "@src/blocks/Counter/Counter"

import "@src/handlers/Home/Home.tw.css"
import Template from "@src/templates/Template/Template"

const Home = () => (
    <Template>
        <main className="home__main">
            <Counter />
        </main>
    </Template>
)

export default Home
