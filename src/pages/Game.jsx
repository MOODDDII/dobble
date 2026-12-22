import { useParams, useLocation, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { generateDobble } from "../utils/generateDobble";
import { Card } from "../components/Card";

export const Game = () => {
  const { roomId } = useParams();
  const { state } = useLocation();

  const [gameStatus, setGameStatus] = useState(false);
  const [round, setRound] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [isBlocked, setIsBlocked] = useState(false);

  const handleReady = () => {
    setScore(0);
    setTimeLeft(60);
    setGameStatus(true);
    setRound(generateDobble());
    setIsBlocked(false);
  };

  useEffect(() => {
    if (!isBlocked) return;

    const unblockTimer = setTimeout(() => {
      setIsBlocked(false);
    }, 1000);
  }, [isBlocked]);

  useEffect(() => {
    if (!gameStatus || timeLeft <= 0) return;

    const timer = setTimeout(() => {
      setTimeLeft((prevTime) => prevTime - 1);

      if (timeLeft === 1) {
        setGameStatus(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [gameStatus, timeLeft]);

  // Handle the selection of a symbol
  const handleSelect = (selectedSymbol) => {
    if (isBlocked || gameStatus !== true && timeLeft === 0) return;

    const isCorrect = round.mainBuild.includes(selectedSymbol) && round.playerBuild.includes(selectedSymbol);
    
    if (isCorrect) {
      setScore((prevScore) => prevScore + 1);
      setRound(generateDobble());
    } else {
      setIsBlocked(true);
    }
  }

  if (!state || !state.name) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="game">
      {gameStatus ? (
        <div className="game-zone">
          {isBlocked && <p className="blocked-message">Incorrect! Please wait...</p>}
          <Card symbols={round.mainBuild} onSelect={handleSelect} />
          you have {score} points and {timeLeft} seconds left!
          <Card symbols={round.playerBuild} onSelect={handleSelect} />
        </div>
      ) : (
        <div className="game-header">
          <h1>Dobble Game</h1>
          <p>
            Welcome, {state?.name}! You are in room: {roomId}
          </p>
          <button onClick={handleReady}>Ready</button>
        </div>
      )}
    </div>
  );
};
