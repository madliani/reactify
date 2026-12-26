import SEOConfig from "@app/blocks/SEO/SEO.config.json"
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
    basePath: string
    description?: string | undefined
    isIndexable: boolean
    isSupportedIE: boolean
    themeColor: string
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

const canonicalURLTemplate: CanonicalURLTemplate = (pathname, site) => {
    return new URL(pathname, site).toString()
}

const descriptionTemplate: DescriptionTemplate = (defaultDesc, desc) => {
    return desc || defaultDesc
}

const titleTemplate: TitleTemplate = (defaultTitle, title) => {
    return title ? `${title} | ${defaultTitle}` : defaultTitle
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

const metadataConfig: Readonly<MetadataConfig> = {
    basePath: SEOConfig.base_path,
    isIndexable: SEOConfig.is_indexable,
    isSupportedIE: SEOConfig.is_supported_ie,
    themeColor: SEOConfig.theme_color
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
    const title = titleTemplate(SEOConfig.title, props.title)

    return (
        <Helmet prioritizeSeoTags>
            <Metadata csp={csp} description={description} {...metadataConfig} />

            <OpenGraphMetadata
                description={description}
                title={title}
                url={canonicalUrl}
                {...ogMetadataConfig}
            />

            <TwitterCardMetadata
                description={description}
                title={title}
                url={canonicalUrl}
                {...tcMetadataConfig}
            />

            <link href={canonicalUrl} rel="canonical" />

            <base href={SEOConfig.base_path} />

            <title>{SEOConfig.title}</title>
        </Helmet>
    )
}

export default SEO
