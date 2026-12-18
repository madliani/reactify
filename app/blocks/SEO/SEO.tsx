import SEOConfig from "@app/blocks/SEO/SEO.config.json"
import Links from "@app/components/Links/Links"
import Metadata from "@app/components/Metadata/Metadata"
import OpenGraphMetadata from "@app/components/Metadata/OpenGraphMetadata"
import TwitterCardMetadata from "@app/components/Metadata/TwitterCardMetadata"
import type { FunctionComponent } from "react"
import { Helmet } from "react-helmet-async"

type CanonicalURLTemplate = (pathname: string, site: string) => string

type DescriptionTemplate = (
    defaultDesc: string,
    desc: string | undefined
) => string
type TitleTemplate = (defaultTitle: string, title: string | undefined) => string

type Keywords = Readonly<string[]>
type KeywordTemplate = (keywords: Keywords) => string

type FormatViewport = (viewportRules: ViewportRules) => string
type ViewportRules = Readonly<[string, number | string]>
type ViewportRuleSet = Readonly<{ [attributes: string]: number | string }>
type ViewportTemplate = (viewport: ViewportRuleSet) => string

type CSPRules = Readonly<[string, Readonly<string[]>]>
type CSPRuleSet = Readonly<{ [directive: string]: Readonly<string[]> }>
type FormatCSPSource = (source: string) => string
type FormatCSP = (cspRules: CSPRules) => string
type CSPTemplate = (csp: CSPRuleSet) => string

interface Props {
    description?: string
    pathname: string
    title: string
}

interface MetadataConfig {
    author: string
    basePath: string
    charset: string
    description?: string | undefined
    isIndexable: boolean
    isSupportedIE: boolean
    themeColor: string
}

interface LinkConfig {
    faviconAtiPath: string
    faviconPath: string
    faviconSVGPath: string
    siteUrl: string
    sitemapPath: string
}

interface OpenGraphConfig {
    imagePath: string
    locale: string
    siteName: string
    type: string
}

interface TwitterCardConfig {
    card: string
    imagePath: string
}

const canonicalURLTemplate: CanonicalURLTemplate = (pathname, site) => {
    return new URL(pathname, site).toString()
}

const descriptionTemplate: DescriptionTemplate = (defaultDesc, desc) => {
    return desc || defaultDesc
}

const titleTemplate: TitleTemplate = (defaultTitle, title) => {
    return title ? `${title} | ${defaultTitle}` : defaultTitle
}

const keywordTemplate: KeywordTemplate = keywords => {
    return keywords.join(", ")
}

const formatViewport: FormatViewport = ([attr, value]) => {
    const formattedAttr = attr.replace("_", "-")
    const formattedValue = typeof value === "number" ? value.toFixed(1) : value

    return `${formattedAttr}=${formattedValue}`
}

const viewportTemplate: ViewportTemplate = viewport => {
    return Object.entries(viewport).map(formatViewport).join(", ")
}

const formatCSPSource: FormatCSPSource = source => {
    const sourceExceptions = ["data:", "https:"]

    return sourceExceptions.includes(source) === true ? source : `'${source}'`
}

const formatCSP: FormatCSP = ([directive, sourceList]) => {
    const formattedDirective = directive.replace("_", "-")
    const formattedSourceList = sourceList.map(formatCSPSource).join(" ")

    return `${formattedDirective} ${formattedSourceList}`
}

const cspTemplate: CSPTemplate = csp => {
    return Object.entries(csp).map(formatCSP).join("; ")
}

const seoMetadata: Readonly<MetadataConfig> = {
    author: SEOConfig.author,
    basePath: SEOConfig.base_path,
    charset: SEOConfig.charset,
    isIndexable: SEOConfig.is_indexable,
    isSupportedIE: SEOConfig.is_supported_ie,
    themeColor: SEOConfig.theme_color
}

const linkMetadata: Readonly<LinkConfig> = {
    faviconAtiPath: SEOConfig.favicon_ati_path,
    faviconPath: SEOConfig.favicon_path,
    faviconSVGPath: SEOConfig.favicon_svg_path,
    siteUrl: SEOConfig.site_url,
    sitemapPath: SEOConfig.sitemap_path
}

const openGraphMetadata: Readonly<OpenGraphConfig> = {
    imagePath: SEOConfig.open_graph.image_path,
    locale: SEOConfig.open_graph.locale,
    siteName: SEOConfig.open_graph.site_name,
    type: SEOConfig.open_graph.type
}

const twitterCardMetadata: Readonly<TwitterCardConfig> = {
    card: SEOConfig.twitter_card.card,
    imagePath: SEOConfig.twitter_card.image_path
}

const SEO: FunctionComponent<Readonly<Props>> = props => {
    const canonicalUrl = canonicalURLTemplate(
        props.pathname,
        SEOConfig.site_url
    )
    const csp = cspTemplate(SEOConfig.csp)
    const description = descriptionTemplate(
        SEOConfig.description,
        props.description
    )
    const keywords = keywordTemplate(SEOConfig.keywords)
    const title = titleTemplate(SEOConfig.title, props.title)
    const viewport = viewportTemplate(SEOConfig.viewport)

    return (
        <Helmet prioritizeSeoTags>
            <Metadata
                csp={csp}
                description={description}
                title={title}
                keywords={keywords}
                viewport={viewport}
                {...seoMetadata}
            />

            <Links canonicalUrl={canonicalUrl} {...linkMetadata} />

            <OpenGraphMetadata
                description={description}
                title={title}
                url={canonicalUrl}
                {...openGraphMetadata}
            />

            <TwitterCardMetadata
                description={description}
                title={title}
                url={canonicalUrl}
                {...twitterCardMetadata}
            />

            <base href={SEOConfig.base_path} />

            <title>{SEOConfig.title}</title>
        </Helmet>
    )
}

export default SEO
