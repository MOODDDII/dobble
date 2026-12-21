import { useParams, useLocation, Navigate } from "react-router-dom";
import { useState } from "react";

export const Game = () => {
  const { roomId } = useParams();
  const { state } = useLocation();

  const [isPlayerReady, setIsPlayerReady] = useState(false);

  const handleReadyClick = () => {
    setIsPlayerReady(true);
  };

  if (!state || !state.name) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="game">
      {isPlayerReady ? (
        <div className="game-zone">sdvsdv</div>
      ) : (
        <div className="game-header">
          <h1>Dobble Game</h1>
          <p>
            Welcome, {state?.name || "Player"}! You are in room: {roomId}
          </p>
          <button onClick={handleReadyClick}>Ready</button>
        </div>
      )}
    </div>
  );
};
