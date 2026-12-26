import type { DeepReadonly } from "@app/libraries/deep-readonly"
import type { ReactNode } from "react"

interface Props {
    children: DeepReadonly<ReactNode>
}

function Layout({ children }: Readonly<Props>): ReactNode {
    return children as ReactNode
}

export default Layout
