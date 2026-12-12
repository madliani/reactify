import Home from "@app/handlers/Home/Home"
import { BrowserRouter, Route, Routes } from "react-router"

const Router = () => (
    <BrowserRouter>
        <Routes>
            <Route index element={<Home />} />
        </Routes>
    </BrowserRouter>
)

export default Router
