import { createRoot } from "react-dom/client"

import App from "./app/App"

const main = () => {
    const rootElement = document.getElementById("root")

    if (rootElement === null) {
        throw new Error('The HTML element with id = "root" is not found.')
    }

    const root = createRoot(rootElement)

    root.render(<App />)
}

main()
