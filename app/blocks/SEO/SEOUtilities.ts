import seoConfigurationJSON from "@app/blocks/SEO/SEO.config.json"
import type { CSPRuleSet } from "@app/libraries/csp"

interface SEOConfig {
    canonicalURL: string
    title: string
}

interface SEOMetadataConfig {
    csp: CSPRuleSet
    description: string
    isIndexable: boolean
    siteURL: string
    themeColor: string
}

interface OGMetadataConfig {
    canonicalURL: string
    description: string
    imagePath: string
    locale: string
    siteName: string
    title: string
    type: string
}

interface TCMetadataConfig {
    canonicalURL: string
    card: string
    description: string
    imagePath: string
    title: string
}

interface MetadataConfigurations {
    seoConfig: SEOConfig
    seoMetadataConfig: SEOMetadataConfig
    ogMetadataConfig: OGMetadataConfig
    tcMetadataConfig: TCMetadataConfig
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

function makeSEOConfiguration(
    pathname: string,
    title: string
): Readonly<SEOConfig> {
    return {
        canonicalURL: canonicalURLTemplate(
            seoConfigurationJSON.site_url,
            pathname
        ),
        title: titleTemplate(seoConfigurationJSON.title, title)
    }
}

function makeSMConfiguration(
    description: string | undefined
): Readonly<SEOMetadataConfig> {
    return {
        csp: seoConfigurationJSON.csp,
        description: descriptionTemplate(
            seoConfigurationJSON.description,
            description
        ),
        isIndexable: seoConfigurationJSON.is_indexable,
        siteURL: seoConfigurationJSON.site_url,
        themeColor: seoConfigurationJSON.theme_color
    }
}

function makeOGMetadataConfiguration(
    pathname: string,
    title: string,
    description: string | undefined
): Readonly<OGMetadataConfig> {
    return {
        canonicalURL: canonicalURLTemplate(
            seoConfigurationJSON.site_url,
            pathname
        ),
        description: descriptionTemplate(
            seoConfigurationJSON.description,
            description
        ),
        imagePath: seoConfigurationJSON.open_graph.image_path,
        locale: seoConfigurationJSON.open_graph.locale,
        siteName: seoConfigurationJSON.open_graph.site_name,
        title: titleTemplate(seoConfigurationJSON.title, title),
        type: seoConfigurationJSON.open_graph.type
    }
}

function makeTCMetadataConfiguration(
    pathname: string,
    title: string,
    description: string | undefined
): Readonly<TCMetadataConfig> {
    return {
        canonicalURL: canonicalURLTemplate(
            seoConfigurationJSON.site_url,
            pathname
        ),
        card: seoConfigurationJSON.twitter_card.card,
        description: descriptionTemplate(
            seoConfigurationJSON.description,
            description
        ),
        imagePath: seoConfigurationJSON.twitter_card.image_path,
        title: titleTemplate(seoConfigurationJSON.title, title)
    }
}

function makeConfigurations(
    pathname: string,
    title: string,
    description: string | undefined
): Readonly<MetadataConfigurations> {
    const seoConfig = makeSEOConfiguration(pathname, title)
    const seoMetadataConfig = makeSMConfiguration(description)
    const ogMetadataConfig = makeOGMetadataConfiguration(
        pathname,
        title,
        description
    )
    const tcMetadataConfig = makeTCMetadataConfiguration(
        pathname,
        title,
        description
    )

    return { ogMetadataConfig, seoConfig, seoMetadataConfig, tcMetadataConfig }
}

export {
    canonicalURLTemplate,
    descriptionTemplate,
    makeConfigurations,
    makeOGMetadataConfiguration,
    makeSEOConfiguration,
    makeTCMetadataConfiguration,
    titleTemplate
}
