import SEOConfig from "@app/blocks/SEO/SEO.config.json"
import type { FunctionComponent } from "react"

type CanonicalURLTemplate = (pathname: string, site: string) => string

interface Props {
    pathname: string
}

const canonicalURLTemplate: CanonicalURLTemplate = (pathname, site) => {
    return new URL(pathname, site).toString()
}

const linkMetadata = {
    faviconAtiPath: SEOConfig.favicon_ati_path,
    faviconPath: SEOConfig.favicon_path,
    faviconSVGPath: SEOConfig.favicon_svg_path,
    siteUrl: SEOConfig.site_url,
    sitemapPath: SEOConfig.sitemap_path
}

const SEOLinks: FunctionComponent<Readonly<Props>> = props => {
    const { pathname } = props

    return (
        <>
            <link
                href={canonicalURLTemplate(pathname, linkMetadata.siteUrl)}
                rel="canonical"
            />
            <link href={linkMetadata.sitemapPath} rel="sitemap" />

            <link
                href={linkMetadata.faviconAtiPath}
                rel="apple-touch-icon"
                type="image/png"
            />
            <link
                href={linkMetadata.faviconPath}
                rel="icon"
                type="image/x-icon"
            />
            <link
                href={linkMetadata.faviconSVGPath}
                rel="icon"
                type="image/svg+xml"
            />
        </>
    )
}

export default SEOLinks
