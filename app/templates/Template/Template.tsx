import Layout from "@app/layouts/Layout/Layout"
import type { FunctionComponent, ReactElement } from "react"

interface Props {
    children: Readonly<ReactElement>
}

const Template: FunctionComponent<Readonly<Props>> = ({ children }) => {
    return <Layout>{children}</Layout>
}

export default Template
