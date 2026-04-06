import { useState } from 'react'
import './App.css'

function App() {
  const [userMove, setUserMove] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [winner, setWinner] = useState("");

  const [computerMove, setComputerMove] = useState("");
  function ComputerMove() {
    const moves = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * moves.length);
    return moves[randomIndex]
  }

  function getEmoji(move) {
  if (move === "rock") return "🪨";
  if (move === "paper") return "📄";
  if (move === "scissors") return "✂️";
  return "";
  }

  const [gameStarted, setGameStarted] = useState(false);
  function handleUserMove(move) {
  setGameStarted(true); 

  setUserMove(move);
  const computer = ComputerMove();
  setComputerMove(computer);

  if (move === computer) return;

  if (
    (move === "rock" && computer === "scissors") || (move === "paper" && computer === "rock") || (move === "scissors" && computer === "paper")
  ) {
    setUserScore(prev => prev + 1);
  } else {
    setComputerScore(prev => prev + 1);
  }
  }


  function handleUserMove(move) {
  if (winner) return; // 🛑 stop game if someone already won

  setGameStarted(true);

  setUserMove(move);
  const computer = ComputerMove();
  setComputerMove(computer);

  if (move === computer) return;

  if (
    (move === "rock" && computer === "scissors") ||
    (move === "paper" && computer === "rock") ||
    (move === "scissors" && computer === "paper")
  ) {
    setUserScore(prev => {
      const newScore = prev + 1;

      if (newScore === 5) {
        setWinner("You");
      }

      return newScore;
    });
  } else {
    setComputerScore(prev => {
      const newScore = prev + 1;

      if (newScore === 5) {
        setWinner("Computer");
      }

      return newScore;
    });
  }
}

  return (
    <div id='body'>
      <h1><u>Rock Paper Scissors</u></h1>
      <main id='main'>
        <h2>Computer {gameStarted && `: ${computerScore}`}</h2>
        <img id='versus' src="versus.png" alt="versus" width="100px" />
        <h2>You {gameStarted && `: ${userScore}`}</h2>
        <p id='moves'>{getEmoji(computerMove)}</p>
        <p id='moves'>{getEmoji(userMove)}</p>
      <section id='btns'>
        <button className='btn' onClick={() => handleUserMove("rock")}>🪨</button>
        <button className='btn' onClick={() => handleUserMove("paper")}>📄</button>
        <button className='btn' onClick={() => handleUserMove("scissors")}>✂️</button>
      </section>
      </main>
      {winner && <h2>{winner} Won! 🎉</h2>}
    </div>
  )
}


export default App
