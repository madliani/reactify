import App from "@react/app/App"
import { createRoot } from "react-dom/client"

const main = () => {
    const rootElement = document.getElementById("root")

    if (rootElement === null) {
        throw new Error('The HTML element with id = "root" is not found.')
    }

    const root = createRoot(rootElement)

    root.render(<App />)
}

main()
