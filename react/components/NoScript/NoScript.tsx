import "@react/components/NoScript/NoScript.tw.css"

const NoScript = () => {
    return (
        <noscript className="noscript">
            <slot />
        </noscript>
    )
}

export default NoScript
