import "@react/components/NoScript/NoScript.tw.css"
import type { ReactNode } from "react"

interface Props {
    children: ReactNode
}

const NoScript = ({ children }: Readonly<Props>) => {
    return <noscript className="noscript">{children}</noscript>
}

export default NoScript
