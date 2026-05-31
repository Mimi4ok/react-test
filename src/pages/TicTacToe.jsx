import React, { useState } from 'react'; // Додали useState
import useTicTacToe from '../hooks/useTicTacToe.js';
import '../App.css'

const TicTacToe = () => {
    // Стан для відстеження: показувати гру чи таблицю рекордів
    const [showLeaderboard, setShowLeaderboard] = useState(false);

    const{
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
    } = useTicTacToe();

    const renderSquare = (i) => {
        const isWinningSquare = winningLine.includes(i);
        return (
            <button
                className={`square ${isWinningSquare ? 'winning' : ''}`}
                onClick={() => handleClick(i)}
            >
              {board[i]}
            </button>
        )
    }

    return (
        <div className="game-container">
          <h2>Хрестики-Нолики</h2>
          
            {/* Кнопка для перемикання екранів */}
            <button 
                className="reset-btn" 
                style={{ backgroundColor: showLeaderboard ? '#4CAF50' : '#2196F3', marginBottom: '20px' }}
                onClick={() => setShowLeaderboard(!showLeaderboard)}
            >
                {showLeaderboard ? 'Назад до гри' : 'Переглянути рекорди'}
            </button>

            <div className="game-layout">
                {/* Якщо НЕ показуємо таблицю — рендериться гра */}
                {!showLeaderboard && (
                    <div className="game-board-section">
                        <div className="status">
                            {winner
                                ? (winner === 'Draw' ? 'Нічія' : `Переможець: ${winner}`)
                                : `Черга гравця: ${isXNext ? 'X' : 'O'}`
                            }
                        </div>
                        <div className="board">
                            <div className="board-row">
                                {renderSquare(0)}{renderSquare(1)}{renderSquare(2)}
                            </div>
                            <div className="board-row">
                                {renderSquare(3)}{renderSquare(4)}{renderSquare(5)}
                            </div>
                            <div className="board-row">
                                {renderSquare(6)}{renderSquare(7)}{renderSquare(8)}
                            </div>
                        </div>
                        <button className="reset-btn" onClick={resetGame}>Почати заново</button>
                        {showNameInput && (
                            <div className="modal">
                                <div className={"modal-content"}>
                                    <h3>Вітаємо, {winner}!</h3>
                                    <p>Введіть ваше ім'я для рекордів:</p>
                                    <input
                                        type="text"
                                        value={playerName}
                                        onChange={(e) => setPlayerName(e.target.value)}
                                        placeholder={"Ваше ім'я"}
                                    />
                                    <button onClick={savedScore}>Зберегти</button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Якщо показуємо таблицю — рендериться ТВОЯ оригінальна таблиця без змін */}
                {showLeaderboard && (
                    <div className={"leaderboard"}>
                        <h3>Таблиця рекордів</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>Ім'я</th>
                                    <th>Дата</th>
                                    <th>Результат</th>
                                </tr>
                            </thead>
                            <tbody>
                            {scores.map((score, index) => (
                                <tr key={index}>
                                    <td>{score.name}</td>
                                    <td>{score.date}</td>
                                    <td>{score.winner}</td>
                                </tr>
                            ))}
                            {scores.length === 0 && (
                                <tr>
                                    <td colSpan={3}>Поки пусто :(</td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TicTacToe;