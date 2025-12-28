import {useLocation, useNavigate,} from "react-router-dom";
import PlayerName from "./PlayerName.jsx";
import Board from "./Board.jsx";
import {useState, useEffect} from "react";
import CostumeButton from "./CostumeButton.jsx";

function GamePage() {
    const navigate = useNavigate();
    const location = useLocation();
    const leftPlayer = location.state?.leftPlayer || "Left Player"
    const rightPlayer = location.state?.rightPlayer || "Right Player"
    const leftColor = location.state?.leftColor || "red"
    const rightColor = location.state?.rightColor || "blue"
    const vsBot = location.state?.vsBot || false;
    const [hintText, setHintText] = useState("");
    const TURN_SECONDS = 10;
    const [timeLeft, setTimeLeft] = useState(TURN_SECONDS);
    const rows = 6
    const cols = 7
    const [board, setBoard] = useState(Array(cols * rows).fill(0))
    const [currentPlayer, setCurrentPlayer] = useState(1)

    const [pendingMove, setPendingMove] = useState(null);
    const [fallingToken, setFallingToken] = useState(null);

    useEffect(() => {
        setTimeLeft(TURN_SECONDS);
    }, [currentPlayer])
    useEffect(() => {
        if (fallingToken || pendingMove) return;
        const id = setInterval(() => {
            setTimeLeft((t) => Math.max(0, t - 1));
        }, 1000);
        return () => clearInterval(id);
    }, [currentPlayer, fallingToken, pendingMove]);
    useEffect(() => {
        if (timeLeft !== 0) return;
        if (fallingToken || pendingMove) return;
        setHintText("");
        setCurrentPlayer((p) => (p === 1 ? 2 : 1));
    }, [timeLeft, fallingToken, pendingMove]);


    function findEmptyIndexInColumns(board, col) {
        for (let r = rows - 1; r >= 0; r--) {
            const idx = r * cols + col
            if (board[idx] === 0) return idx
        }
        return -1
    }

    function handleColumnClick(col) {
        if (fallingToken) return;

        if (vsBot && currentPlayer === 2) return;

        const idx = findEmptyIndexInColumns(board, col)
        if (idx === -1) return;
        const row = Math.floor(idx / cols);
        setPendingMove({idx, player: currentPlayer, col, row});
        setFallingToken({col, row, player: currentPlayer});

    }

    function checkWinner(board) {
        const cols = 7
        const rows = 6
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const i = r * cols + c
                const p = board[i]
                // אין סיבה לבדוק מיקום זה
                if (p === 0) continue
                // בדיקה ימינה
                if (c <= cols - 4) {
                    if (
                        board[i + 1] === p && board[i + 2] === p && board[i + 3] === p
                    ) {
                        return p
                    }
                }
                // בדיקה למטה
                if (r <= rows - 4) {
                    if (
                        board[i + cols] === p && board[i + 2 * cols] === p && board[i + 3 * cols] === p
                    ) {
                        return p
                    }
                }
                // בדיקה אלכסון למטה ימינה
                if (r <= rows - 4 && c <= cols - 4) {
                    const step = cols + 1
                    if (board[i + step] === p && board[i + 2 * step] === p && board[i + 3 * step] === p) {
                        return p;
                    }
                }
                // בדיקה אלכסון למטה שמאלה
                if (r <= rows - 4 && c >= 3) {
                    const step = cols - 1;
                    if (board[i + step] === p && board[i + 2 * step] === p && board[i + 3 * step] === p) {
                        return p;
                    }
                }
            }
        }
        return 0
    }

    function hasWinningMove(boardArr, player) {
        for (let c = 0; c < cols; c++) {
            const idx = findEmptyIndexInColumns(boardArr, c);
            if (idx === -1) continue;
            const testBoard = boardArr.slice();
            testBoard[idx] = player;
            if (checkWinner(testBoard) === player) {
                return true;
            }
        }
        return false;
    }

    function handleHintClick() {
        if (fallingToken || pendingMove) return;
        if (vsBot && currentPlayer === 2) return;
        const canWinNextMove = hasWinningMove(board, currentPlayer);
        setHintText(canWinNextMove ? "You can win next move!" : "You can't win next move!");
        setTimeout(() => setHintText(""), 2500);
    }

    function handleFallingEnd() {
        if (!pendingMove) return;

        const {idx, player} = pendingMove;

        const newBoard = board.slice();
        newBoard[idx] = player;
        setBoard(newBoard);

        const winner = checkWinner(newBoard);
        if (winner !== 0) {
            const winnerName = winner === 1 ? leftPlayer : rightPlayer;
            setPendingMove(null);
            setFallingToken(null);
            navigate("/winner", {state: {winnerName}});
            return;
        }
        setCurrentPlayer(player === 1 ? 2 : 1);
        setPendingMove(null);
        setFallingToken(null);
    }

    useEffect(() => {
        if (!vsBot) return;
        if (currentPlayer !== 2) return;
        if (fallingToken) return;
        if (pendingMove) return;

        const timeoutId = setTimeout(() => {
            const validCols = [];
            for (let c = 0; c < cols; c++) {
                if (findEmptyIndexInColumns(board, c) !== -1) validCols.push(c);
            }
            if (validCols.length === 0) return;
            const wouldWin = (player, col) => {
                const idx = findEmptyIndexInColumns(board, col);
                if (idx === -1) return false;
                const testBoard = board.slice();
                testBoard[idx] = player;
                return checkWinner(testBoard) === player;
            };
            let chosenCol = validCols.find(c => wouldWin(2, c));
            if (chosenCol === undefined) chosenCol = validCols.find(c => wouldWin(1, c));

            if (chosenCol === undefined) {
                const prefer = [3, 2, 4, 1, 5, 0, 6];
                chosenCol = prefer.find(c => validCols.includes(c));
            }

            if (chosenCol === undefined) {
                chosenCol = validCols[Math.floor(Math.random() * validCols.length)];
            }
            const idx = findEmptyIndexInColumns(board, chosenCol);
            if (idx === -1) return;
            const row = Math.floor(idx / cols);

            setPendingMove({idx, player: 2, col: chosenCol, row});
            setFallingToken({col: chosenCol, row, player: 2});
        }, 450);
        return () => clearTimeout(timeoutId);
    }, [vsBot, currentPlayer, board, fallingToken, pendingMove, cols]);


    return (
        <div style={{padding: 20,}}>

            <div style={{
                marginTop: 12,
                marginBottom: 18,
                textAlign: "center",
                fontSize: 20,
                fontWeight: 800,
                padding: "10px 14px",
                borderRadius: 10,
                border: "2px solid rgba(0,0,0,0.35)",
                width: "fit-content",
                marginLeft: "auto",
                marginRight: "auto",
                boxShadow: "0 8px 18px rgba(0,0,0,0.12)",
            }
            }>
                Current turn: {currentPlayer === 1 ? leftPlayer : rightPlayer} | Time: {timeLeft}            </div>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                maxWidth: "100%",
                margin: "0 auto"

            }}>
                <PlayerName name={leftPlayer} active={currentPlayer === 1}/>
                <PlayerName name={rightPlayer} active={currentPlayer === 2}/>
            </div>

            <div style={{
                marginTop: 30,
                height: 500,
                maxWidth: 900,
                marginLeft: "auto",
                marginRight: "auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}>

                <Board board={board}
                       onColumnClick={handleColumnClick}
                       leftColor={leftColor}
                       rightColor={rightColor}
                       fallingToken={fallingToken}
                       onFallingEnd={handleFallingEnd}

                />
            </div>
            <div
                style={{
                    marginTop: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 14,
                }}>
                <CostumeButton
                    text="Hint"
                    disabled={fallingToken || pendingMove || (vsBot && currentPlayer === 2)}
                    onClick={handleHintClick}
                />
                {hintText && (
                    <div style={{marginTop: 12, fontWeight: 700, textAlign: "center"}}>
                        {hintText}
                    </div>
                )}
            </div>


            <div style={{
                width: 200,
                height: 400,
            }}>
                <CostumeButton
                    onClick={() => navigate("/")}
                    text="Restart game"/>
            </div>


        </div>
    )
}

export default GamePage;