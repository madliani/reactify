import type { FunctionComponent } from "react"

interface Props {
    csp: string
    description?: string | undefined
    isIndexable: boolean
    themeColor: string
}

const Metadata: FunctionComponent<Readonly<Props>> = props => {
    const { description, themeColor, isIndexable, csp } = props

    return (
        <>
            <meta content={description} name="description" />
            <meta content={themeColor} name="theme-color" />
            {isIndexable ? (
                <meta content="follow, index" name="robots" />
            ) : (
                <meta content="nofollow, noindex" name="robots" />
            )}

            <meta content={csp} httpEquiv="content-security-policy" />
        </>
    )
}

export default Metadata
