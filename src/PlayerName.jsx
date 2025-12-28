function PlayerName(props) {
    const style = {
        minWidth: 180,
        padding: "10px 14px",
        borderRadius: 10,
        fontSize: 22,
        fontWeight: 800,
        letterSpacing: "0.5px",
        textAlign: "center",
        border: props.active ? "3px solid black" : "2px solid rgba(0,0,0,0.35)",
        backgroundColor: props.active ? "#f3d8c9" : "#e8c9b5",
        boxShadow: props.active ? "0 10px 20px rgba(0,0,0,0.18)" : "none",
    }
    return (
        <div style={style}>
            {props.name}
        </div>
    )
}

export default PlayerName