import Home from "@app/handlers/Home/Home"
import type { JSX } from "react"
import { BrowserRouter, Route, Routes } from "react-router"

function Router(): JSX.Element {
    return (
        <BrowserRouter>
            <Routes>
                <Route index element={<Home />} />
            </Routes>
        </BrowserRouter>
    )
}

export default Router
