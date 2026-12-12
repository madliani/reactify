import Layout from "@app/layouts/Layout/Layout"
import type { ReactElement } from "react"

interface Props {
    children: Readonly<ReactElement>
}

const Template = ({ children }: Readonly<Props>) => {
    return <Layout>{children}</Layout>
}

export default Template
