import MetadataConfig from "@react/configurations/metadata.config.json"

interface Props {
    csp: typeof MetadataConfig.csp
}

function formatSource(source: string): string {
    const sourceExceptions = ["data:", "https:"]

    if (sourceExceptions.includes(source)) {
        return source
    }

    return `'${source}'`
}

function formatCSP([directive, sourceList]: [string, string[]]): string {
    const formattedDirective = directive.replace("_", "-"),
        formattedSourceList = sourceList.map(formatSource).join(" ")

    return `${formattedDirective} ${formattedSourceList}`
}

function cspTemplate(csp: typeof MetadataConfig.csp): string {
    return Object.entries(csp).map(formatCSP).join("; ")
}

const CSP = (props: Readonly<Props>) => {
    const { csp } = props

    return (
        <meta content={cspTemplate(csp)} httpEquiv="content-security-policy" />
    )
}

export default CSP
