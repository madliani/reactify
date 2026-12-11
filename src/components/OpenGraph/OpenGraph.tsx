interface Props {
    description: string
    imagePath: string
    locale: string
    siteName: string
    title: string
    type: string
    url: string
}

const OpenGraph = (props: Readonly<Props>) => {
    const { description, imagePath, locale, siteName, title, type, url } = props

    return (
        <>
            <meta content={description} property="og:description" />
            <meta content={imagePath} property="og:image" />
            <meta content={locale} property="og:locale" />
            <meta content={siteName} property="og:site_name" />
            <meta content={title} property="og:title" />
            <meta content={type} property="og:type" />
            <meta content={url} property="og:url" />
        </>
    )
}

export default OpenGraph
