import Home from "@app/handlers/Home/Home"
import type { FunctionComponent } from "react"
import { BrowserRouter, Route, Routes } from "react-router"

const Router: FunctionComponent = () => (
    <BrowserRouter>
        <Routes>
            <Route index element={<Home />} />
        </Routes>
    </BrowserRouter>
)

export default Router
