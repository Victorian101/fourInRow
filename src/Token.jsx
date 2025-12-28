function Token(props) {
    const style = {
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        backgroundColor: props.color || "white",
        border: "2px solid rgba(0,0,0,0.25)",
        boxShadow: "inset 0 6px 10px rgba(0,0,0,0.18)",
    }
    return (
        <div style={style}></div>
    )
}
export default Token;