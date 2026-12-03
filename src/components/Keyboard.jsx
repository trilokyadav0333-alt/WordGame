import React from "react";

const KEY_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export default function Keyboard({ keyStatuses, onKeyPress, disabled }) {
  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="key-row" key={row}>
          {rowIndex === 2 && (
            <button
              className="key key-action"
              onClick={() => onKeyPress("ENTER")}
              disabled={disabled}
              aria-label="Enter"
            >
              Enter
            </button>
          )}
          {row.split("").map((letter) => (
            <button
              className={`key ${keyStatuses[letter] ? `key-${keyStatuses[letter]}` : ""}`}
              key={letter}
              onClick={() => onKeyPress(letter)}
              disabled={disabled}
              aria-label={letter}
            >
              {letter}
            </button>
          ))}
          {rowIndex === 2 && (
            <button
              className="key key-action key-backspace"
              onClick={() => onKeyPress("BACKSPACE")}
              disabled={disabled}
              aria-label="Backspace"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5H20a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-7-7 7-7Z" />
                <path d="m12 9 6 6m0-6-6 6" />
              </svg>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
