import React, { useState } from 'react';
import './App.css';
import TicTacToe from "./pages/TicTacToe.jsx";
import LeaderboardPage from "./LeaderboardPage.jsx";

function App() {
  // Стан для відстеження поточної сторінки
  const [currentPage, setCurrentPage] = useState('game');

  return (
   <div className="App">
       {currentPage === 'game' ? (
           <TicTacToe navigateToLeaderboard={() => setCurrentPage('leaderboard')} />
       ) : (
           <LeaderboardPage navigateToGame={() => setCurrentPage('game')} />
       )}
   </div>
  );
}

export default App;