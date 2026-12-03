import React from "react";

export const ROWS = 6;
export const COLUMNS = 5;

function Tile({ letter, status, submitted, rowIndex, columnIndex, current }) {
  const classes = [
    "tile",
    letter ? "tile-filled" : "",
    submitted ? `tile-${status}` : "",
    current && letter ? "tile-pop" : "",
    submitted ? "tile-flip" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={submitted ? { animationDelay: `${columnIndex * 170}ms` } : undefined}
      aria-label={
        letter
          ? `${letter}${submitted ? `, ${status}` : ""}`
          : `Row ${rowIndex + 1}, column ${columnIndex + 1}`
      }
    >
      {letter}
    </div>
  );
}

export default function Board({ guesses, currentGuess, gameStatus }) {
  const gameOver = gameStatus !== "playing";

  return (
    <div className="board" role="grid" aria-label="Guess board">
      {Array.from({ length: ROWS }, (_, rowIndex) => {
        const submitted = guesses[rowIndex];
        const activeRow = rowIndex === guesses.length && !gameOver;
        const rowWord = submitted
          ? submitted.word
          : activeRow
            ? currentGuess
            : "";

        return (
          <div className="board-row" role="row" key={rowIndex}>
            {Array.from({ length: COLUMNS }, (_, columnIndex) => (
              <Tile
                key={columnIndex}
                letter={rowWord[columnIndex] || ""}
                status={submitted?.result[columnIndex]}
                submitted={Boolean(submitted)}
                rowIndex={rowIndex}
                columnIndex={columnIndex}
                current={activeRow}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
