
function CostumeButton(props) {

    const style = {
        padding: "5px",
        width: "40%",
        height: "30px",
        margin: 20,
        border: "1px solid black",
        borderRadius: 5,
        cursor: "pointer",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: props.disabled
            ? "rgba(255,255,255,0.55)"
            : "rgba(255,255,255,0.90)",
        color: props.disabled
            ? "rgba(0,0,0,0.35)"
            : "rgba(0,0,0,0.78)",

    }
    return (
        <button
            type="button"
            disabled={props.disabled}
            onClick = {props.onClick}
            style={style}>
            {props.text}
        </button>
    )
}

export default CostumeButton;