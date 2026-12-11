import NoScriptComponent from "@react/components/NoScript/NoScript"

const NoScript = () => {
    return (
        <NoScriptComponent>
            For full functionality of this site it is necessary to{" "}
            <span className="noscript__enable-js">enable JavaScript</span>.
        </NoScriptComponent>
    )
}

export default NoScript
