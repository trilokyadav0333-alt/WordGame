import React from "react";
import Icon from "./Icon.jsx";

export default function Header({ theme, onThemeChange, onHelp, onNewGame }) {
  return (
    <header className="topbar">
      <div className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="brand-copy">
        <div className="brand-title">WORDLE<span>.</span></div>
        <div className="brand-subtitle">A little word puzzle</div>
      </div>
      <div className="header-actions">
        <button
          className="icon-button"
          onClick={onHelp}
          aria-label="How to play"
          title="How to play"
        >
          <Icon name="help" />
        </button>
        <button
          className="icon-button theme-toggle"
          onClick={onThemeChange}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          <Icon name={theme === "light" ? "moon" : "sun"} />
        </button>
        <button className="new-game-button" onClick={onNewGame}>
          <span className="new-game-plus">+</span>
          <span>New game</span>
        </button>
      </div>
    </header>
  );
}
