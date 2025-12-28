import Token from "./Token.jsx";
import {useLayoutEffect, useRef, } from "react";

function Board(props) {
    const rows = 6
    const cols = 7
    const boardRef = useRef(null);
    const fallingRef = useRef(null);


    const boardStyle = {
        width: 620,
        aspectRatio: "7 / 6",
        backgroundColor: "#1e3cff",
        padding: 14,
        borderRadius: 14,
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gridTemplateRows: "repeat(6, 1fr)",
        gap: 10,
        position: "relative"
    }

    const holeStyle = {
        backgroundColor: "white", borderRadius: "50%", border: "2px solid rgba(0,0,0,0.25)",
    }

    function getColor(value) {
        if (value === 1) return props.leftColor
        if (value === 2) return props.rightColor
        return "white"
    }


    useLayoutEffect(() => {
        if (!props.fallingToken) {
            return;
        }

        const {row: targetRow, col: targetCol} = props.fallingToken;
        const boardEl = boardRef.current;
        const fallEl = fallingRef.current;
        if (!boardEl || !fallEl) return;

        const cellEl = boardEl.querySelector(
            `[data-row="${targetRow}"][data-col="${targetCol}"]`
        );
        if (!cellEl) return;

        const boardRect = boardEl.getBoundingClientRect();
        const cellRect = cellEl.getBoundingClientRect();

        const left = cellRect.left - boardRect.left;
        const topEnd = cellRect.top - boardRect.top;
        const width = cellRect.width;
        const height = cellRect.height;

        const topStart = -height - 10;

        fallEl.style.transition = "none";
        fallEl.style.left = `${left}px`;
        fallEl.style.top = `${topStart}px`;
        fallEl.style.width = `${width}px`;
        fallEl.style.height = `${height}px`;

        requestAnimationFrame(() => {
            fallEl.style.transition = "top 420ms cubic-bezier(0.2, 0.9, 0.25, 1)";
            fallEl.style.top = `${topEnd}px`;
        });
    }, [props.fallingToken, props.leftColor, props.rightColor]);

    function handleFallTransitionEnd(e) {
        if (e.propertyName !== "top") return;
        props.onFallingEnd?.();
    }

    const fallingColor =
        props.fallingToken?.player === 1 ? props.leftColor : props.rightColor;


    return (
        <div style={boardStyle} ref={boardRef}>
            {props.fallingToken && (
                <div
                    ref={fallingRef}
                    onTransitionEnd={handleFallTransitionEnd}
                    style={{
                        position: "absolute",
                        left: 0,
                        top: -9999,
                        width: 0,
                        height: 0,
                        pointerEvents: "none",
                        zIndex: 5,
                    }}
                >
                    <Token color={fallingColor}/>
                </div>
            )}

            {props.board.map((cellValue, i) => {
                const c = i % cols;
                const r = Math.floor(i / cols);

                return (
                    <div
                        key={i}
                        data-row={r}
                        data-col={c}
                        onClick={() => props.onColumnClick(c)}
                        style={holeStyle}
                    >
                        <Token color={getColor(cellValue)}/>
                    </div>
                );
            })}
        </div>
    );
}

export default Board;