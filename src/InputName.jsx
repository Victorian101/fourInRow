function InputName(props) {
    const style = {
        padding: 7,
        border: "1px solid grey",
        borderRadius: 9,
        backgroundColor: "transparent",
        fontSize: 16,
        letterSpacing: "0.5px",
        fontFamily: "system-ui, Arial",
        outline: "none",
        boxShadow: "0 0 12px 2px rgba(255,255,255,1)",

    }
    return (
        <input
        type="text"
        placeholder={props.placeholder}
        value={props.value}
        onChange={props.onChange}
        style={style}/>
    )
}
export default InputName;