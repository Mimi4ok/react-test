import React, { useState, useEffect } from 'react';
import './App.css';

const LeaderboardPage = ({ navigateToGame }) => {
    const [scores, setScores] = useState([]);

    useEffect(() => {
        const savedScores = JSON.parse(sessionStorage.getItem('ticTacToeScores')) || [];
        setScores(savedScores);
    }, []);

    return (
        <div className="game-container">
            <div className="leaderboard" style={{ width: '100%', maxWidth: '600px' }}>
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
                                <td colSpan={3} style={{ textAlign: 'center' }}>Поки пусто :(</td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <div style={{ marginTop: '20px', textAlign: 'center' }}>
                    <button className="reset-btn" onClick={navigateToGame}>
                        Назад до гри
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LeaderboardPage;