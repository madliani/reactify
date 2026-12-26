import SEOConfig from "@app/blocks/SEO/SEO.config.json"
import Metadata from "@app/components/Metadata/Metadata"
import OpenGraphMetadata from "@app/components/Metadata/OpenGraphMetadata"
import TwitterCardMetadata from "@app/components/Metadata/TwitterCardMetadata"
import type { DeepReadonly } from "@app/libraries/deep-readonly"
import type { FunctionComponent } from "react"
import { Helmet } from "react-helmet-async"

type CSPRules = [string, string[]]

interface CSPRuleSet {
    [directive: string]: string[]
}

interface Props {
    description?: string
    pathname: string
    title: string
}

interface MetadataConfig {
    description?: string | undefined
    isIndexable: boolean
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

function canonicalURLTemplate(pathname: string, site: string): string {
    return new URL(pathname, site).toString()
}

function descriptionTemplate(
    defaultDesc: string,
    desc: string | undefined
): string {
    return desc || defaultDesc
}

function titleTemplate(defaultTitle: string, title: string): string {
    return title ? `${title} | ${defaultTitle}` : defaultTitle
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

const metadataConfig: Readonly<MetadataConfig> = {
    isIndexable: SEOConfig.is_indexable,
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

            <title>{SEOConfig.title}</title>
        </Helmet>
    )
}

export default SEO
