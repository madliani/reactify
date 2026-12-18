import type { FunctionComponent } from "react"

interface Props {
    card: string
    description: string
    imagePath: string
    title: string
    url: string
}

const TwitterCardMetadata: FunctionComponent<Readonly<Props>> = props => {
    const { card, description, imagePath, title, url } = props

    return (
        <>
            <meta content={card} property="twitter:card" />
            <meta content={description} property="twitter:description" />
            <meta content={imagePath} property="twitter:image" />
            <meta content={title} property="twitter:title" />
            <meta content={url} property="twitter:url" />
        </>
    )
}

export default TwitterCardMetadata
