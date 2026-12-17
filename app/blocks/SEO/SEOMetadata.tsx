import SEOConfig from "@app/blocks/SEO/SEO.config.json"
import CSP from "@app/components/CSP/CSP"
import type { FunctionComponent } from "react"

type Keywords = Readonly<string[]>
type ViewportRules = Readonly<[string, number | string]>
type ViewportRuleSet = Readonly<{ [attributes: string]: number | string }>

type DescriptionTemplate = (
    defaultDesc: string,
    desc: string | undefined
) => string
type FormatViewport = (viewportRules: ViewportRules) => string
type JoinKeywords = (keywords: Keywords) => string
type TitleTemplate = (defaultTitle: string, title: string | undefined) => string
type ViewportTemplate = (viewport: ViewportRuleSet) => string

interface Props {
    description?: string | undefined
    title: string
}

const descTemplate: DescriptionTemplate = (defaultDesc, desc) => {
    return desc || defaultDesc
}

const formatViewport: FormatViewport = ([attr, value]) => {
    const formattedAttr = attr.replace("_", "-")
    const formattedValue = typeof value === "number" ? value.toFixed(1) : value

    return `${formattedAttr}=${formattedValue}`
}

const joinKeywords: JoinKeywords = keywords => {
    return keywords.join(", ")
}

const titleTemplate: TitleTemplate = (defaultTitle, title) => {
    return title ? `${title} | ${defaultTitle}` : defaultTitle
}

const viewportTemplate: ViewportTemplate = viewport => {
    return Object.entries(viewport).map(formatViewport).join(", ")
}

const metadata = {
    author: SEOConfig.author,
    basePath: SEOConfig.base_path,
    charset: SEOConfig.charset,
    csp: SEOConfig.csp,
    description: SEOConfig.description,
    isIndexable: SEOConfig.is_indexable,
    isSupportedIE: SEOConfig.is_supported_ie,
    keywords: SEOConfig.keywords,
    themeColor: SEOConfig.theme_color,
    title: SEOConfig.title,
    viewport: viewportTemplate(SEOConfig.viewport)
}

const SEOMetadata: FunctionComponent<Readonly<Props>> = props => {
    const { description, title } = props

    return (
        <>
            <meta charSet={metadata.charset} />

            <meta content={metadata.author} name="author" />
            <meta
                content={descTemplate(metadata.description, description)}
                name="description"
            />
            <meta content={joinKeywords(metadata.keywords)} name="keywords" />
            <meta content={metadata.themeColor} name="theme-color" />
            <meta content={titleTemplate(metadata.title, title)} name="title" />
            <meta content={metadata.viewport} name="viewport" />
            {metadata.isIndexable ? (
                <meta content="follow, index" name="robots" />
            ) : (
                <meta content="nofollow, noindex" name="robots" />
            )}

            <CSP csp={metadata.csp} />
            {metadata.isSupportedIE && (
                <meta content="ie=edge" httpEquiv="X-UA-Compatible" />
            )}
        </>
    )
}

export default SEOMetadata
