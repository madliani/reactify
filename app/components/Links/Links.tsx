import type { FunctionComponent } from "react"

interface Props {
    canonicalUrl: string
    faviconAtiPath: string
    faviconPath: string
    faviconSVGPath: string
    siteUrl: string
    sitemapPath: string
}

const Links: FunctionComponent<Readonly<Props>> = props => {
    const {
        canonicalUrl,
        sitemapPath,
        faviconAtiPath,
        faviconPath,
        faviconSVGPath
    } = props

    return (
        <>
            <link href={canonicalUrl} rel="canonical" />
            <link href={sitemapPath} rel="sitemap" />

            <link
                href={faviconAtiPath}
                rel="apple-touch-icon"
                type="image/png"
            />
            <link href={faviconPath} rel="icon" type="image/x-icon" />
            <link href={faviconSVGPath} rel="icon" type="image/svg+xml" />
        </>
    )
}

export default Links
