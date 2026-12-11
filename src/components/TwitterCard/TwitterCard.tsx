interface Props {
    card: string
    description: string
    imagePath: string
    title: string
    url: string
}

const TwitterCard = (props: Readonly<Props>) => {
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

export default TwitterCard
