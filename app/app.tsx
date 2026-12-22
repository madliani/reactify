import Router from "@app/router/Router"
import type { ReadonlyObject } from "@lib/utility-types"
import { createRoot } from "react-dom/client"

type Render = (rootElement: ReadonlyObject<HTMLElement>) => void

interface App {
    render: Render
}

const render: Render = rootElement => {
    const root = createRoot(rootElement as HTMLElement)

    root.render(<Router />)
}

const app: Readonly<App> = { render: render }

export default app
