import React, { useState } from "react";

function RandomNumber() {
  const [number, setNumber] = useState(null);

  const generateNumber = () => {
    const nextNumber = Math.floor(Math.random() * 100) + 1;
    setNumber(nextNumber);
  };

  return (
    <section className="utility-card" aria-labelledby="random-heading">
      <div className="card-icon random-icon" aria-hidden="true">?</div>
      <p className="eyebrow">UTILITY 02</p>
      <h2 id="random-heading">Random Number</h2>
      <p className="card-description">
        Generate a fresh number between 1 and 100.
      </p>

      <div className="value-panel random-panel" aria-live="polite">
        <span className="value-label">GENERATED NUMBER</span>
        <output className="main-value">
          {number === null ? "—" : number}
        </output>
      </div>

      <p className="helper-message" role="status">
        {number === null
          ? "No number generated yet"
          : "Your number is ready!"}
      </p>

      <button className="action-button primary-button generate-button" onClick={generateNumber}>
        Generate Random Number <span aria-hidden="true">↗</span>
      </button>
    </section>
  );
}

export default RandomNumber;
