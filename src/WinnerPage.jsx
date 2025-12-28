import CostumeButton from "./CostumeButton.jsx";
import {useLocation, useNavigate} from "react-router-dom";

function WinnerPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const winnerName = location.state?.winnerName || "Unknown"
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start",
                backgroundColor: "#f6f2ee",
                padding: 20,
                paddingTop: 150
            }}>
            <div
                style={{
                    width: "min(600px, 100%)",
                    backgroundColor: "white",
                    borderRadius: 16,
                    padding: 40,
                    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                    textAlign: "center",
                    border: "1px solid rgba(0,0,0,0.08)",
                }}>

                <div style={{fontSize: 42, fontWeight: 900, marginBottom: 12}}>
                    The winner is
                </div>
                <div
                    style={{
                        display: "inline-block",
                        padding: "10px 18px",
                        borderRadius: 999,
                        backgroundColor: "#e8c9b5",
                        fontSize: 34,
                        fontWeight: 900,
                        marginBottom: 28,
                    }}>
                    {winnerName}
                </div>

                <div style={{justifyContent: "center", display: "flex",}}>
                    <CostumeButton
                        onClick={() => navigate("/")}
                        text="Restart Game"
                    />
                </div>
            </div>
        </div>
    );
}

export default WinnerPage;