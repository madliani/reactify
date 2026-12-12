import CSP from "@app/components/CSP/CSP"
import OpenGraph from "@app/components/OpenGraph/OpenGraph"
import TwitterCard from "@app/components/TwitterCard/TwitterCard"
import Configuration from "@app/configurations/configuration.json"
import { Helmet } from "react-helmet-async"

interface Props {
    description?: string
    pathname: string
    title: string
}

function canonicalURLTemplate(pathname: string, site: string): string {
    return new URL(pathname, site).toString()
}

function descTemplate(defaultDesc: string, desc: string | undefined): string {
    return desc || defaultDesc
}

function formatViewport([attr, value]: [string, number | string]): string {
    const formattedAttr = attr.replace("_", "-"),
        formattedValue = typeof value === "number" ? value.toFixed(1) : value

    return `${formattedAttr}=${formattedValue}`
}

function joinKeywords(keywords: typeof Configuration.keywords): string {
    return keywords.join(", ")
}

function titleTemplate(
    defaultTitle: string,
    title: string | undefined
): string {
    return title ? `${title} | ${defaultTitle}` : defaultTitle
}

function viewportTemplate(viewport: typeof Configuration.viewport): string {
    return Object.entries(viewport).map(formatViewport).join(", ")
}

const metadata = {
    atiPath: Configuration.ati_path,
    author: Configuration.author,
    basePath: Configuration.base_path,
    charset: Configuration.charset,
    csp: Configuration.csp,
    description: Configuration.description,
    faviconPath: Configuration.favicon_path,
    faviconSVGPath: Configuration.favicon_svg_path,
    isIndexable: Configuration.is_indexable,
    isSupportedIE: Configuration.is_supported_ie,
    keywords: Configuration.keywords,
    siteUrl: Configuration.site_url,
    sitemapPath: Configuration.sitemap_path,
    themeColor: Configuration.theme_color,
    title: Configuration.title,
    viewport: viewportTemplate(Configuration.viewport)
}

const openGraphMetadata = {
    imagePath: Configuration.open_graph.image_path,
    locale: Configuration.open_graph.locale,
    siteName: Configuration.open_graph.site_name,
    type: Configuration.open_graph.type
}

const twitterCardMetadata = {
    card: Configuration.twitter_card.card,
    imagePath: Configuration.twitter_card.image_path
}

const SEO = (props: Readonly<Props>) => {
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
