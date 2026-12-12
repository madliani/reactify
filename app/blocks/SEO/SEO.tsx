import CSP from "@app/components/CSP/CSP"
import OpenGraph from "@app/components/OpenGraph/OpenGraph"
import TwitterCard from "@app/components/TwitterCard/TwitterCard"
import SEOConfiguration from "@app/configurations/seo.config.json"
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

function joinKeywords(keywords: typeof SEOConfiguration.keywords): string {
    return keywords.join(", ")
}

function titleTemplate(
    defaultTitle: string,
    title: string | undefined
): string {
    return title ? `${title} | ${defaultTitle}` : defaultTitle
}

function viewportTemplate(viewport: typeof SEOConfiguration.viewport): string {
    return Object.entries(viewport).map(formatViewport).join(", ")
}

const metadata = {
    atiPath: SEOConfiguration.ati_path,
    author: SEOConfiguration.author,
    basePath: SEOConfiguration.base_path,
    charset: SEOConfiguration.charset,
    csp: SEOConfiguration.csp,
    description: SEOConfiguration.description,
    faviconPath: SEOConfiguration.favicon_path,
    faviconSVGPath: SEOConfiguration.favicon_svg_path,
    isIndexable: SEOConfiguration.is_indexable,
    isSupportedIE: SEOConfiguration.is_supported_ie,
    keywords: SEOConfiguration.keywords,
    siteUrl: SEOConfiguration.site_url,
    sitemapPath: SEOConfiguration.sitemap_path,
    themeColor: SEOConfiguration.theme_color,
    title: SEOConfiguration.title,
    viewport: viewportTemplate(SEOConfiguration.viewport)
}

const openGraphMetadata = {
    imagePath: SEOConfiguration.open_graph.image_path,
    locale: SEOConfiguration.open_graph.locale,
    siteName: SEOConfiguration.open_graph.site_name,
    type: SEOConfiguration.open_graph.type
}

const twitterCardMetadata = {
    card: SEOConfiguration.twitter_card.card,
    imagePath: SEOConfiguration.twitter_card.image_path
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
