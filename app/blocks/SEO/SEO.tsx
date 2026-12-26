import SEOConfig from "@app/blocks/SEO/SEO.config.json"
import type { DeepReadonly } from "@app/libraries/deep-readonly"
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

const ogMetadataConfig: Readonly<OGMetadataConfig> = {
    imagePath: SEOConfig.open_graph.image_path,
    locale: SEOConfig.open_graph.locale,
    siteName: SEOConfig.open_graph.site_name,
    type: SEOConfig.open_graph.type
}

const tcMetadataConfig: Readonly<TCMetadataConfig> = {
    card: SEOConfig.twitter_card.card,
    imagePath: SEOConfig.twitter_card.image_path
}

function SEO(props: Readonly<Props>): JSX.Element {
    const canonicalURL = canonicalURLTemplate(
        SEOConfig.site_url,
        props.pathname
    )
    const csp = cspTemplate(SEOConfig.csp)
    const description = descriptionTemplate(
        SEOConfig.description,
        props.description
    )
    const title = titleTemplate(SEOConfig.title, props.title)

    return (
        <Helmet prioritizeSeoTags>
            <meta content={description} name="description" />
            <meta content={SEOConfig.theme_color} name="theme-color" />
            {SEOConfig.is_indexable ? (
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

            <title>{SEOConfig.title}</title>
        </Helmet>
    )
}

export default SEO
