import React from "react";

export default function HelpDialog({ onClose }) {
  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <section
        className="help-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="dialog-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <span className="eyebrow">HOW TO PLAY</span>
        <h2 id="help-title">Find the hidden word.</h2>
        <p>Guess the five-letter word in six tries. After each guess, the tiles show how close you are.</p>
        <div className="example-row">
          <span className="example-tile tile-correct">S</span>
          <span className="example-tile">T</span>
          <span className="example-tile">O</span>
          <span className="example-tile">N</span>
          <span className="example-tile">E</span>
          <span className="example-description"><b>Green</b> is right letter, right place.</span>
        </div>
        <div className="example-row">
          <span className="example-tile">C</span>
          <span className="example-tile tile-present">R</span>
          <span className="example-tile">A</span>
          <span className="example-tile">N</span>
          <span className="example-tile">E</span>
          <span className="example-description"><b>Yellow</b> is in the word, different place.</span>
        </div>
        <div className="example-row">
          <span className="example-tile">P</span>
          <span className="example-tile">I</span>
          <span className="example-tile">L</span>
          <span className="example-tile tile-absent">O</span>
          <span className="example-tile">T</span>
          <span className="example-description"><b>Gray</b> is not in the word.</span>
        </div>
        <p className="help-footnote">Words must be in the word list. Press Enter to submit.</p>
      </section>
    </div>
  );
}
