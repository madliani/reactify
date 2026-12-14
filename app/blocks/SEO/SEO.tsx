import SEOConfig from "@app/blocks/SEO/SEO.config.json"
import SEOLinks from "@app/blocks/SEO/SEOLinks"
import SEOMetadata from "@app/blocks/SEO/SEOMetadata"
import OpenGraph from "@app/components/OpenGraph/OpenGraph"
import TwitterCard from "@app/components/TwitterCard/TwitterCard"
import type { FunctionComponent } from "react"
import { Helmet } from "react-helmet-async"

type CanonicalURLTemplate = (pathname: string, site: string) => string
type DescriptionTemplate = (
    defaultDesc: string,
    desc: string | undefined
) => string
type TitleTemplate = (defaultTitle: string, title: string | undefined) => string

interface Props {
    description?: string
    pathname: string
    title: string
}

const canonicalURLTemplate: CanonicalURLTemplate = (pathname, site) => {
    return new URL(pathname, site).toString()
}

const descTemplate: DescriptionTemplate = (defaultDesc, desc) => {
    return desc || defaultDesc
}

const titleTemplate: TitleTemplate = (defaultTitle, title) => {
    return title ? `${title} | ${defaultTitle}` : defaultTitle
}

const metadata = {
    basePath: SEOConfig.base_path,
    description: SEOConfig.description,
    siteUrl: SEOConfig.site_url,
    title: SEOConfig.title
}

const openGraphMetadata = {
    imagePath: SEOConfig.open_graph.image_path,
    locale: SEOConfig.open_graph.locale,
    siteName: SEOConfig.open_graph.site_name,
    type: SEOConfig.open_graph.type
}

const twitterCardMetadata = {
    card: SEOConfig.twitter_card.card,
    imagePath: SEOConfig.twitter_card.image_path
}

const SEO: FunctionComponent<Readonly<Props>> = props => {
    const { description, pathname, title } = props

    return (
        <Helmet prioritizeSeoTags>
            <SEOMetadata description={description} title={title} />

            <base href={metadata.basePath} />

            <SEOLinks pathname={pathname} />

            <title>{metadata.title}</title>

            <OpenGraph
                description={descTemplate(metadata.description, description)}
                imagePath={openGraphMetadata.imagePath}
                locale={openGraphMetadata.locale}
                siteName={openGraphMetadata.siteName}
                title={titleTemplate(metadata.title, title)}
                type={openGraphMetadata.type}
                url={canonicalURLTemplate(pathname, metadata.siteUrl)}
            />

            <TwitterCard
                card={twitterCardMetadata.card}
                description={descTemplate(metadata.description, description)}
                imagePath={twitterCardMetadata.imagePath}
                title={titleTemplate(metadata.title, title)}
                url={canonicalURLTemplate(pathname, metadata.siteUrl)}
            />
        </Helmet>
    )
}

export default SEO
