import seoConfigurationJSON from "@app/blocks/SEO/SEO.config.json"
import { makeConfigurations } from "@app/blocks/SEO/SEOUtilities"
import { cspTemplate } from "@app/libraries/csp"
import type { JSX } from "react"
import { Helmet } from "react-helmet-async"

interface Props {
    description?: string | undefined
    pathname: string
    title: string
}

function SEO(props: Readonly<Props>): JSX.Element {
    const { description, pathname, title } = props
    const { seoConfig, seoMetadataConfig, ogMetadataConfig, tcMetadataConfig } =
        makeConfigurations(pathname, title, description)
    const csp = cspTemplate(seoConfigurationJSON.csp)

    return (
        <Helmet prioritizeSeoTags>
            <meta content={seoMetadataConfig.description} name="description" />
            <meta content={seoMetadataConfig.themeColor} name="theme-color" />
            {seoMetadataConfig.isIndexable ? (
                <meta content="follow, index" name="robots" />
            ) : (
                <meta content="nofollow, noindex" name="robots" />
            )}

            <meta content={csp} httpEquiv="content-security-policy" />

            <meta
                content={ogMetadataConfig.description}
                property="og:description"
            />
            <meta content={ogMetadataConfig.imagePath} property="og:image" />
            <meta content={ogMetadataConfig.locale} property="og:locale" />
            <meta content={ogMetadataConfig.siteName} property="og:site_name" />
            <meta content={ogMetadataConfig.title} property="og:title" />
            <meta content={ogMetadataConfig.type} property="og:type" />
            <meta content={ogMetadataConfig.canonicalURL} property="og:url" />

            <meta content={tcMetadataConfig.card} property="twitter:card" />
            <meta
                content={tcMetadataConfig.description}
                property="twitter:description"
            />
            <meta
                content={tcMetadataConfig.imagePath}
                property="twitter:image"
            />
            <meta content={tcMetadataConfig.title} property="twitter:title" />
            <meta
                content={tcMetadataConfig.canonicalURL}
                property="twitter:url"
            />

            <link href={seoConfig.canonicalURL} rel="canonical" />

            <title>{seoConfigurationJSON.title}</title>
        </Helmet>
    )
}

export default SEO
