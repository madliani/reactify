import seoConfigurationJSON from "@app/blocks/SEO/SEO.config.json"
import type DeepReadonly from "@app/libraries/deep-readonly"

type CSPRules = [string, string[]]

interface CSPRuleSet {
    [directive: string]: string[]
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

export {
    canonicalURLTemplate,
    cspTemplate,
    descriptionTemplate,
    ogMetadataConfig,
    seoConfig,
    tcMetadataConfig,
    titleTemplate
}
