import seoConfigurationJSON from "@app/blocks/SEO/SEO.config.json"
import type DeepReadonly from "@app/libraries/deep-readonly"
import type { JSX } from "react"
import { Helmet } from "react-helmet-async"

type CSPRules = [string, string[]]

interface CSPRuleSet {
    [directive: string]: string[]
}

interface Props {
    description?: string | undefined
    pathname: string
    title: string
}

interface SEOConfig {
    csp: CSPRuleSet
    description: string
    isIndexable: boolean
    siteURL: string
    themeColor: string
    title: string
}

interface OGMetadataConfig {
    imagePath: string
    locale: string
    siteName: string
    type: string
}

interface TCMetadataConfig {
    card: string
    imagePath: string
}

const seoConfig: Readonly<SEOConfig> = {
    csp: seoConfigurationJSON.csp,
    description: seoConfigurationJSON.description,
    isIndexable: seoConfigurationJSON.is_indexable,
    siteURL: seoConfigurationJSON.site_url,
    themeColor: seoConfigurationJSON.theme_color,
    title: seoConfigurationJSON.title
}

const ogMetadataConfig: Readonly<OGMetadataConfig> = {
    imagePath: seoConfigurationJSON.open_graph.image_path,
    locale: seoConfigurationJSON.open_graph.locale,
    siteName: seoConfigurationJSON.open_graph.site_name,
    type: seoConfigurationJSON.open_graph.type
}

const tcMetadataConfig: Readonly<TCMetadataConfig> = {
    card: seoConfigurationJSON.twitter_card.card,
    imagePath: seoConfigurationJSON.twitter_card.image_path
}

function canonicalURLTemplate(siteURL: string, pathname: string): string {
    return new URL(pathname, siteURL).toString()
}

function descriptionTemplate(
    siteDescription: string,
    pageDescription: string | undefined
): string {
    return pageDescription ?? siteDescription
}

function titleTemplate(siteTitle: string, pageTitle: string): string {
    return pageTitle ? `${pageTitle} | ${siteTitle}` : siteTitle
}

function formatCSPSource(source: string): string {
    const sourceExceptions = ["data:", "https:"]

    return sourceExceptions.includes(source) === true ? source : `'${source}'`
}

function formatCSP([directive, sourceList]: DeepReadonly<CSPRules>): string {
    const formattedDirective = directive.replace("_", "-")
    const formattedSourceList = sourceList.map(formatCSPSource).join(" ")

    return `${formattedDirective} ${formattedSourceList}`
}

function cspTemplate(csp: DeepReadonly<CSPRuleSet>): string {
    return Object.entries(csp).map(formatCSP).join("; ")
}

function SEO(props: Readonly<Props>): JSX.Element {
    const canonicalURL = canonicalURLTemplate(seoConfig.siteURL, props.pathname)
    const csp = cspTemplate(seoConfigurationJSON.csp)
    const description = descriptionTemplate(
        seoConfig.description,
        props.description
    )
    const title = titleTemplate(seoConfig.title, props.title)

    return (
        <Helmet prioritizeSeoTags>
            <meta content={description} name="description" />
            <meta content={seoConfig.themeColor} name="theme-color" />
            {seoConfig.isIndexable ? (
                <meta content="follow, index" name="robots" />
            ) : (
                <meta content="nofollow, noindex" name="robots" />
            )}

            <meta content={csp} httpEquiv="content-security-policy" />

            <meta content={description} property="og:description" />
            <meta content={ogMetadataConfig.imagePath} property="og:image" />
            <meta content={ogMetadataConfig.locale} property="og:locale" />
            <meta content={ogMetadataConfig.siteName} property="og:site_name" />
            <meta content={title} property="og:title" />
            <meta content={ogMetadataConfig.type} property="og:type" />
            <meta content={canonicalURL} property="og:url" />

            <meta content={tcMetadataConfig.card} property="twitter:card" />
            <meta content={description} property="twitter:description" />
            <meta
                content={tcMetadataConfig.imagePath}
                property="twitter:image"
            />
            <meta content={title} property="twitter:title" />
            <meta content={canonicalURL} property="twitter:url" />

            <link href={canonicalURL} rel="canonical" />

            <title>{seoConfigurationJSON.title}</title>
        </Helmet>
    )
}

export default SEO
