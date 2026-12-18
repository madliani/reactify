import CSPMetadata from "@app/components/SEO/CSPMetadata"
import type { FunctionComponent } from "react"

interface Props {
    author: string
    basePath: string
    charset: string
    csp: string
    description?: string | undefined
    isIndexable: boolean
    isSupportedIE: boolean
    keywords: string
    themeColor: string
    title: string
    viewport: string
}

const Metadata: FunctionComponent<Readonly<Props>> = props => {
    const {
        description,
        title,
        charset,
        author,
        keywords,
        themeColor,
        viewport,
        isIndexable,
        isSupportedIE,
        csp
    } = props

    return (
        <>
            <meta charSet={charset} />

            <meta content={author} name="author" />
            <meta content={description} name="description" />
            <meta content={keywords} name="keywords" />
            <meta content={themeColor} name="theme-color" />
            <meta content={title} name="title" />
            <meta content={viewport} name="viewport" />
            {isIndexable ? (
                <meta content="follow, index" name="robots" />
            ) : (
                <meta content="nofollow, noindex" name="robots" />
            )}

            <CSPMetadata csp={csp} />
            {isSupportedIE && (
                <meta content="ie=edge" httpEquiv="X-UA-Compatible" />
            )}
        </>
    )
}

export default Metadata
