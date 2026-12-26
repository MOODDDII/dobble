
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
    const [timeLeft, setTimeLeft] = useState(60);
    const [isBlocked, setIsBlocked] = useState(false);

    const handleReady = () => {
        setScore(0);
        setTimeLeft(60);
        setRound(generateDobble());
        setIsBlocked(false);
        setGameStatus(true);
    };

    // Unlock after an incorrect answer
    useEffect(() => {
        if (!isBlocked) return;

        const unblockTimer = setTimeout(() => {
            setIsBlocked(false);
        }, 1000);

        return () => clearTimeout(unblockTimer);
    }, [isBlocked]);

    // Game timer
    useEffect(() => {
        if (!gameStatus || timeLeft <= 0) return;

        const timer = setTimeout(() => {
            setTimeLeft((prevTime) => prevTime - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [gameStatus, timeLeft]);

    // End game when time runs out
    useEffect(() => {
        if (timeLeft === 0) {
            setGameStatus(false);
        }
    }, [timeLeft]);

    // Handle symbol selection
    const handleSelect = (selectedSymbol) => {
        if (!gameStatus || isBlocked || !round) return;

        const isCorrect =
            round.mainBuild.includes(selectedSymbol) &&
            round.playerBuild.includes(selectedSymbol);

        if (isCorrect) {
            setScore((prevScore) => prevScore + 1);
            setRound(generateDobble());
        } else {
            setIsBlocked(true);
        }
    };

    if (!state?.name) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="game">
            {!gameStatus ? (
                <div className="game-header">
                    <h1>Dobble Game</h1>

                    <p>
                        Welcome, {state.name}!
                    </p>

                    <p>
                        You are in room: <strong>{roomId}</strong>
                    </p>

                    {timeLeft === 0 && (
                        <p className="final-score">
                            Game over! Your score: {score}
                        </p>
                    )}

                    <button onClick={handleReady}>
                        {timeLeft === 0 ? "Play Again" : "Ready"}
                    </button>
                </div>
            ) : (
                <div className="game-zone">
                    {isBlocked && (
                        <p className="blocked-message">
                            Incorrect! Please wait...
                        </p>
                    )}

                    {round && (
                        <>
                            <Card
                                symbols={round.mainBuild}
                                onSelect={handleSelect}
                                type="main"
                            />

                            <div className="game-stats">
                                <div className="stat">
                                    <span className="stat-label">
                                        SCORE
                                    </span>

                                    <span className="stat-value">
                                        {score}
                                    </span>
                                </div>

                                <div className="stat">
                                    <span className="stat-label">
                                        TIME
                                    </span>

                                    <span className="stat-value">
                                        {timeLeft}s
                                    </span>
                                </div>
                            </div>

                            <Card
                                symbols={round.playerBuild}
                                onSelect={handleSelect}
                                type="player"
                            />
                        </>
                    )}
                </div>
            )}
        </div>
    );
};
