type CSPRules = Readonly<[string, Readonly<string[]>]>
type CSPRuleSet = Readonly<{ [directive: string]: Readonly<string[]> }>

interface Props {
    csp: CSPRuleSet
}

const formatSource = (source: string): string => {
    const sourceExceptions = ["data:", "https:"]

    if (sourceExceptions.includes(source)) {
        return source
    }

    return `'${source}'`
}

const formatCSP = ([directive, sourceList]: CSPRules): string => {
    const formattedDirective = directive.replace("_", "-"),
        formattedSourceList = sourceList.map(formatSource).join(" ")

    return `${formattedDirective} ${formattedSourceList}`
}

const cspTemplate = (csp: CSPRuleSet): string => {
    return Object.entries(csp).map(formatCSP).join("; ")
}

const CSP = (props: Readonly<Props>) => {
    const { csp } = props

    return (
        <meta content={cspTemplate(csp)} httpEquiv="content-security-policy" />
    )
}

export default CSP
