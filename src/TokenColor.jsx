function TokenColor(props) {
    return (
        <div>
            <input
                type="color"
                onChange={(e) => props.onChange(e.target.value)}
                value={props.value}/>
            <div>
                Choose Color
            </div>
        </div>
    )
}

export default TokenColor