import Layout from "@app/layouts/Layout/Layout"
import type { DeepReadonly } from "@app/libraries/deep-readonly"
import type { JSX, ReactNode } from "react"

interface Props {
    children: DeepReadonly<ReactNode>
}

function Template({ children }: Readonly<Props>): JSX.Element {
    return <Layout>{children}</Layout>
}

export default Template
