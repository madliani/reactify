import type { ReactNode } from "react"

interface Props {
    children: ReactNode
}

const Layout = ({ children }: Readonly<Props>) => {
    return children
}

export default Layout
