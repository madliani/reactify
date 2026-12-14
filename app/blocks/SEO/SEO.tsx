import SEOConfig from "@app/blocks/SEO/SEO.config.json"
import CSP from "@app/components/CSP/CSP"
import OpenGraph from "@app/components/OpenGraph/OpenGraph"
import TwitterCard from "@app/components/TwitterCard/TwitterCard"
import type { FunctionComponent } from "react"
import { Helmet } from "react-helmet-async"

type Keywords = Readonly<string[]>
type ViewportRules = Readonly<[string, number | string]>
type ViewportRuleSet = Readonly<{ [attributes: string]: number | string }>

type CanonicalURLTemplate = (pathname: string, site: string) => string
type DescriptionTemplate = (
    defaultDesc: string,
    desc: string | undefined
) => string
type FormatViewport = (viewportRules: ViewportRules) => string
type JoinKeywords = (keywords: Keywords) => string
type TitleTemplate = (defaultTitle: string, title: string | undefined) => string
type ViewportTemplate = (viewport: ViewportRuleSet) => string

interface Props {
    description?: string
    pathname: string
    title: string
}

const canonicalURLTemplate: CanonicalURLTemplate = (pathname, site) => {
    return new URL(pathname, site).toString()
}

const descTemplate: DescriptionTemplate = (defaultDesc, desc) => {
    return desc || defaultDesc
}

const formatViewport: FormatViewport = ([attr, value]) => {
    const formattedAttr = attr.replace("_", "-"),
        formattedValue = typeof value === "number" ? value.toFixed(1) : value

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
    atiPath: SEOConfig.ati_path,
    author: SEOConfig.author,
    basePath: SEOConfig.base_path,
    charset: SEOConfig.charset,
    csp: SEOConfig.csp,
    description: SEOConfig.description,
    faviconPath: SEOConfig.favicon_path,
    faviconSVGPath: SEOConfig.favicon_svg_path,
    isIndexable: SEOConfig.is_indexable,
    isSupportedIE: SEOConfig.is_supported_ie,
    keywords: SEOConfig.keywords,
    siteUrl: SEOConfig.site_url,
    sitemapPath: SEOConfig.sitemap_path,
    themeColor: SEOConfig.theme_color,
    title: SEOConfig.title,
    viewport: viewportTemplate(SEOConfig.viewport)
}

const openGraphMetadata = {
    imagePath: SEOConfig.open_graph.image_path,
    locale: SEOConfig.open_graph.locale,
    siteName: SEOConfig.open_graph.site_name,
    type: SEOConfig.open_graph.type
}

const twitterCardMetadata = {
    card: SEOConfig.twitter_card.card,
    imagePath: SEOConfig.twitter_card.image_path
}

const SEO: FunctionComponent<Readonly<Props>> = props => {
    const { description, pathname, title } = props

    return (
        <Helmet prioritizeSeoTags>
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

            <base href={metadata.basePath} />

            <link
                href={canonicalURLTemplate(pathname, metadata.siteUrl)}
                rel="canonical"
            />
            <link href={metadata.sitemapPath} rel="sitemap" />

            <link
                href={metadata.atiPath}
                rel="apple-touch-icon"
                type="image/png"
            />
            <link href={metadata.faviconPath} rel="icon" type="image/x-icon" />
            <link
                href={metadata.faviconSVGPath}
                rel="icon"
                type="image/svg+xml"
            />

            <title>{metadata.title}</title>

            <OpenGraph
                description={descTemplate(metadata.description, description)}
                imagePath={openGraphMetadata.imagePath}
                locale={openGraphMetadata.locale}
                siteName={openGraphMetadata.siteName}
                title={titleTemplate(metadata.title, title)}
                type={openGraphMetadata.type}
                url={canonicalURLTemplate(pathname, metadata.siteUrl)}
            />

            <TwitterCard
                card={twitterCardMetadata.card}
                description={descTemplate(metadata.description, description)}
                imagePath={twitterCardMetadata.imagePath}
                title={titleTemplate(metadata.title, title)}
                url={canonicalURLTemplate(pathname, metadata.siteUrl)}
            />
        </Helmet>
    )
}

export default SEO
