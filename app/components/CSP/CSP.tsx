import type { FunctionComponent } from "react"

type CSPRules = Readonly<[string, Readonly<string[]>]>
type CSPRuleSet = Readonly<{ [directive: string]: Readonly<string[]> }>

type FormatSource = (source: string) => string
type FormatCSP = (cspRules: CSPRules) => string
type CSPTemplate = (csp: CSPRuleSet) => string

interface Props {
    csp: CSPRuleSet
}

const formatSource: FormatSource = source => {
    const sourceExceptions = ["data:", "https:"]

    if (sourceExceptions.includes(source)) {
        return source
    }

    return `'${source}'`
}

const formatCSP: FormatCSP = ([directive, sourceList]) => {
    const formattedDirective = directive.replace("_", "-"),
        formattedSourceList = sourceList.map(formatSource).join(" ")

    return `${formattedDirective} ${formattedSourceList}`
}

const cspTemplate: CSPTemplate = csp => {
    return Object.entries(csp).map(formatCSP).join("; ")
}

const CSP: FunctionComponent<Readonly<Props>> = props => {
    const { csp } = props

    return (
        <meta content={cspTemplate(csp)} httpEquiv="content-security-policy" />
    )
}

export default CSP
