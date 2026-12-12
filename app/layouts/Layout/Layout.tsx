import type { ReactElement } from "react"

interface Props {
    children: Readonly<ReactElement>
}

const Layout = ({ children }: Readonly<Props>) => {
    return children
}

export default Layout
