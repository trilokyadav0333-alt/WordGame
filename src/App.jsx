import React, { useCallback, useEffect, useMemo, useState } from "react";
import Board, { ROWS, COLUMNS } from "./components/Board.jsx";
import Header from "./components/Header.jsx";
import GameHeading from "./components/GameHeading.jsx";
import Keyboard from "./components/Keyboard.jsx";
import HelpDialog from "./components/HelpDialog.jsx";
import ResultPanel from "./components/ResultPanel.jsx";
import { ANSWERS, VALID_WORDS, scoreGuess } from "./words.js";

function getRandomAnswer(previousAnswer) {
  let answer = ANSWERS[Math.floor(Math.random() * ANSWERS.length)];
  while (ANSWERS.length > 1 && answer === previousAnswer) {
    answer = ANSWERS[Math.floor(Math.random() * ANSWERS.length)];
  }
  return answer;
}

export default function App() {
  const [answer, setAnswer] = useState(() => getRandomAnswer());
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [gameStatus, setGameStatus] = useState("playing");
  const [theme, setTheme] = useState(
    () => window.localStorage.getItem("wordle-theme") || "light",
  );
  const [toast, setToast] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  const keyStatuses = useMemo(() => {
    const statuses = {};
    guesses.forEach((guess) => {
      guess.word.split("").forEach((letter, index) => {
        const status = guess.result[index];
        const rank = { absent: 1, present: 2, correct: 3 };
        if (!statuses[letter] || rank[status] > rank[statuses[letter]]) {
          statuses[letter] = status;
        }
      });
    });
    return statuses;
  }, [guesses]);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => setToast(""), 1700);
  }, []);

  const startNewGame = useCallback(() => {
    setAnswer((previous) => getRandomAnswer(previous));
    setGuesses([]);
    setCurrentGuess("");
    setGameStatus("playing");
    setToast("");
  }, []);

  const submitGuess = useCallback(() => {
    if (gameStatus !== "playing") return;
    if (currentGuess.length < COLUMNS) {
      showToast("Not enough letters");
      return;
    }
    if (!VALID_WORDS.has(currentGuess)) {
      showToast("Not in word list");
      return;
    }

    const result = scoreGuess(currentGuess, answer);
    const nextGuesses = [...guesses, { word: currentGuess, result }];
    setGuesses(nextGuesses);
    setCurrentGuess("");

    if (currentGuess === answer) {
      setGameStatus("won");
      showToast("Brilliant!");
    } else if (nextGuesses.length === ROWS) {
      setGameStatus("lost");
    }
  }, [answer, currentGuess, gameStatus, guesses, showToast]);

  const handleKeyPress = useCallback(
    (key) => {
      if (gameStatus !== "playing") return;
      if (key === "ENTER") {
        submitGuess();
      } else if (key === "BACKSPACE") {
        setCurrentGuess((guess) => guess.slice(0, -1));
      } else if (/^[A-Z]$/.test(key) && currentGuess.length < COLUMNS) {
        setCurrentGuess((guess) => `${guess}${key}`);
      }
    },
    [currentGuess.length, gameStatus, submitGuess],
  );

  useEffect(() => {
    const handlePhysicalKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      } else if (event.key === "Escape" && showHelp) {
        setShowHelp(false);
      }
    };
    window.addEventListener("keydown", handlePhysicalKey);
    return () => window.removeEventListener("keydown", handlePhysicalKey);
  }, [handleKeyPress, showHelp]);

  useEffect(() => {
    window.localStorage.setItem("wordle-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const attemptCount = guesses.length;
  const gameOver = gameStatus !== "playing";

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Header
        theme={theme}
        onThemeChange={() => setTheme((value) => (value === "light" ? "dark" : "light"))}
        onHelp={() => setShowHelp(true)}
        onNewGame={startNewGame}
      />

      <section className="game-content" aria-label="Wordle game">
        <GameHeading />

        <div className="game-meta">
          <span className="attempt-indicator">
            <span className={`status-dot ${gameStatus}`} />
            {gameOver ? "ROUND COMPLETE" : "YOUR TURN"}
          </span>
          <span className="attempt-counter">{attemptCount} <i>/</i> 6 guesses</span>
        </div>

        <Board
          guesses={guesses}
          currentGuess={currentGuess}
          gameStatus={gameStatus}
        />

        <ResultPanel
          gameStatus={gameStatus}
          attemptCount={attemptCount}
          answer={answer}
          onNewGame={startNewGame}
        />

        <div className="keyboard-wrap">
          <Keyboard
            keyStatuses={keyStatuses}
            onKeyPress={handleKeyPress}
            disabled={gameOver}
          />
          <div className="keyboard-hint">
            <span className="keyboard-icon">⌨</span>
            You can also use your keyboard
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>Made for curious minds</span>
        <span className="footer-spark">✳</span>
        <span>Take a guess, take a breath.</span>
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}
      {showHelp && <HelpDialog onClose={() => setShowHelp(false)} />}
    </main>
  );
}
