import {useState} from "react";
import InputName from "./InputName.jsx";
import CostumeButton from "./CostumeButton.jsx";
import {useNavigate} from "react-router-dom";
import TokenColor from "./TokenColor.jsx";

function LandingPage() {
    const [leftPlayer, setLeftPlayer] = useState("")
    const [rightPlayer, setRightPlayer] = useState("")
    const [leftColor, setLeftColor] = useState("")
    const [rightColor, setRightColor] = useState("")
    const isWhiteLeft = leftColor.toLowerCase() === "#ffffff";
    const isWhiteRight = rightColor.toLowerCase() === "#ffffff";
    const isSameColor = leftColor.toLowerCase() === rightColor.toLowerCase()

    const disabledStart =
        leftPlayer.length < 1 ||
        rightPlayer.length < 1 ||
        isWhiteLeft ||
        isWhiteRight ||
        isSameColor

    const navigate = useNavigate()
    return (
        <div style={{
            border: "1px solid black",
            padding: 10,
            margin: "50px auto",
            marginTop: "100px",
            borderRadius: 10,
            backgroundColor: "#e8c9b5",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            maxWidth: 700,
            width: "100%",
        }}>
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: 16,
                width: "100%",
                justifyContent: "center",
            }}>
                <InputName
                    placeholder="Left Player"
                    value={leftPlayer}
                    onChange={(e) => setLeftPlayer(e.target.value)}/>
                <TokenColor
                    value = {leftColor}
                    onChange = {setLeftColor}
                    />

                <InputName
                    style={{
                        marginLeft: 50
                    }}
                    placeholder="Right Player"
                    value={rightPlayer}
                    onChange={(e) => setRightPlayer(e.target.value)}/>
                <TokenColor
                    value={rightColor}
                    onChange = {setRightColor}
                    />
            </div>

            <CostumeButton
                text="START"
                disabled={disabledStart}
                onClick={() => navigate("/game", {
                    state: {
                        leftPlayer: leftPlayer,
                        rightPlayer: rightPlayer,
                        leftColor: leftColor,
                        rightColor: rightColor,
                        vsBot: false
                    }
                })}/>

            <CostumeButton
            text = "Play vs Bot"
            disabled = {
                leftPlayer.length < 1 || isWhiteLeft || isWhiteRight || isSameColor
            }
            onClick = {() => {
                navigate("/game", {
                    state: {
                        leftPlayer: leftPlayer,
                        rightPlayer: "BOT",
                        leftColor: leftColor,
                        rightColor: rightColor,
                        vsBot: true
                    }
                })
            }}/>
            Vs Bot enter your name on left
            <div>
                The left player start the game
            </div>
        </div>

    )
}

export default LandingPage;

