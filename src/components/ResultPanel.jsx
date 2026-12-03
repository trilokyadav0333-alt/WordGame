import React from "react";

export default function ResultPanel({ gameStatus, attemptCount, answer, onNewGame }) {
  return (
    <div className={`result-panel ${gameStatus}`} aria-live="polite">
      {gameStatus === "won" && (
        <>
          <span className="result-sparkle">✦</span>
          <div>
            <strong>You got it!</strong>
            <span>Solved in {attemptCount} {attemptCount === 1 ? "guess" : "guesses"}.</span>
          </div>
          <button onClick={onNewGame}>Play again <span>→</span></button>
        </>
      )}
      {gameStatus === "lost" && (
        <>
          <span className="result-sparkle">↗</span>
          <div>
            <strong>Good try!</strong>
            <span>The word was <b>{answer}</b>.</span>
          </div>
          <button onClick={onNewGame}>Try again <span>→</span></button>
        </>
      )}
    </div>
  );
}
