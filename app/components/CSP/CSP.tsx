type CSPRules = [string, string[]]

interface CSPRuleSet {
    [directive: string]: string[]
}

interface Props {
    csp: CSPRuleSet
}

function formatSource(source: string): string {
    const sourceExceptions = ["data:", "https:"]

    if (sourceExceptions.includes(source)) {
        return source
    }

    return `'${source}'`
}

function formatCSP([directive, sourceList]: CSPRules): string {
    const formattedDirective = directive.replace("_", "-"),
        formattedSourceList = sourceList.map(formatSource).join(" ")

    return `${formattedDirective} ${formattedSourceList}`
}

function cspTemplate(csp: CSPRuleSet): string {
    return Object.entries(csp).map(formatCSP).join("; ")
}

const CSP = (props: Readonly<Props>) => {
    const { csp } = props

    return (
        <meta content={cspTemplate(csp)} httpEquiv="content-security-policy" />
    )
}

export default CSP
