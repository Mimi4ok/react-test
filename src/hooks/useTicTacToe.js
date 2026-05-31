import {useState, useEffect} from "react";
import {calculateWinner} from "../utils/gameLogic.js";

const useTicTacToe = () => {
    const [board, setBoard] = useState(Array(9). fill(null));
    const [isXNext, setIsXNext] = useState(true);
    const [winner, setWinner] = useState(null);
    const [winningLine, setWinningLine] = useState([]);
    const [scores, setScores] = useState([]);
    const [playerName, setPlayerName] = useState('');
    const [showNameInput, setShowNameInput] = useState(false);

    useEffect(() => {
        const savedScores = JSON.parse(sessionStorage.getItem('ticTacToeScores')) || [];
        setScores(savedScores);
    }, []);

    const handleClick = (i) => {
        if(winner || board[i]){
            return;
        }
        const newBoard = board.slice();
        newBoard[i] = isXNext ? 'X' : 'O';
        setBoard(newBoard);
        setIsXNext(!isXNext);

        const result = calculateWinner(newBoard);
        if(result){
            setWinner(result.winner);
            setWinningLine(result.line);
            if(result.winner !== 'Draw'){
                setShowNameInput(true);
            }
        }
    };
    const savedScore = () => {
        if(!playerName.trim()) {
            return;
        }
        const newScore = {
            name: playerName,
            date: new Date().toLocaleString(),
            winner
        };
        const updatedScores = [newScore, ...scores].slice(0,10);
        setScores(updatedScores);
        sessionStorage.setItem('ticTacToeScores', JSON.stringify(updatedScores));
        setShowNameInput(false);
        setPlayerName('');
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
        setWinner(null);
        setWinningLine([]);
        setShowNameInput(false);
    };

    return {
        board,
        isXNext,
        winner,
        winningLine,
        scores,
        playerName,
        showNameInput,
        setPlayerName,
        handleClick,
        savedScore,
        resetGame
    }
}
export default useTicTacToe;