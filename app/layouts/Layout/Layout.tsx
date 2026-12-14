import type { FunctionComponent, ReactElement } from "react"

interface Props {
    children: Readonly<ReactElement>
}

const Layout: FunctionComponent<Readonly<Props>> = ({ children }) => {
    return children
}

export default Layout
