import seoConfigurationJSON from "@app/blocks/SEO/SEO.config.json"
import {
    canonicalURLTemplate,
    descriptionTemplate,
    ogMetadataConfig,
    seoConfig,
    tcMetadataConfig,
    titleTemplate
} from "@app/blocks/SEO/SEOUtilities"
import { cspTemplate } from "@app/libraries/csp"
import type { JSX } from "react"
import { Helmet } from "react-helmet-async"

interface Props {
    description?: string | undefined
    pathname: string
    title: string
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
