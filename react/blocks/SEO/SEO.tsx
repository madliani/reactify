import CSP from "@react/components/CSP/CSP"
import OpenGraph from "@react/components/OpenGraph/OpenGraph"
import TwitterCard from "@react/components/TwitterCard/TwitterCard"
import MetadataConfig from "@react/configurations/metadata.config.json"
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

function joinKeywords(keywords: typeof MetadataConfig.keywords): string {
    return keywords.join(", ")
}

function titleTemplate(
    defaultTitle: string,
    title: string | undefined
): string {
    return title ? `${title} | ${defaultTitle}` : defaultTitle
}

function viewportTemplate(viewport: typeof MetadataConfig.viewport): string {
    return Object.entries(viewport).map(formatViewport).join(", ")
}

const metadata = {
    atiPath: MetadataConfig.ati_path,
    author: MetadataConfig.author,
    basePath: MetadataConfig.base_path,
    charset: MetadataConfig.charset,
    csp: MetadataConfig.csp,
    description: MetadataConfig.description,
    faviconPath: MetadataConfig.favicon_path,
    faviconSVGPath: MetadataConfig.favicon_svg_path,
    generator: Astro.generator,
    isIndexable: MetadataConfig.is_indexable,
    isSupportedIE: MetadataConfig.is_supported_ie,
    keywords: MetadataConfig.keywords,
    siteUrl: MetadataConfig.site_url,
    sitemapPath: MetadataConfig.sitemap_path,
    themeColor: MetadataConfig.theme_color,
    title: MetadataConfig.title,
    viewport: viewportTemplate(MetadataConfig.viewport)
}

const openGraphMetadata = {
    imagePath: MetadataConfig.open_graph.image_path,
    locale: MetadataConfig.open_graph.locale,
    siteName: MetadataConfig.open_graph.site_name,
    type: MetadataConfig.open_graph.type
}

const twitterCardMetadata = {
    card: MetadataConfig.twitter_card.card,
    imagePath: MetadataConfig.twitter_card.image_path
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
            <meta content={metadata.generator} name="generator" />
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
