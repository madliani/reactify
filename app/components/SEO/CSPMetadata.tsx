import type { FunctionComponent } from "react"

interface Props {
    csp: string
}

const CSPMetadata: FunctionComponent<Readonly<Props>> = props => {
    const { csp } = props

    return <meta content={csp} httpEquiv="content-security-policy" />
}

export default CSPMetadata
