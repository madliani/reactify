import App from "@app/App"
import { createRoot } from "react-dom/client"

type Main = () => void

const main: Main = () => {
    const rootElement = document.getElementById("root")

    if (rootElement === null) {
        throw new Error('The HTML element with id = "root" is not found in DOM')
    }

    const root = createRoot(rootElement)

    root.render(<App />)
}

window.addEventListener("DOMContentLoaded", main)
