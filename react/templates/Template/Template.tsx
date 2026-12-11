import Layout from "@react/layouts/Layout/Layout"
import type { ReactNode } from "react"

interface Props {
    children: ReactNode
}

const Template = ({ children }: Readonly<Props>) => {
    return <Layout>{children}</Layout>
}

export default Template
