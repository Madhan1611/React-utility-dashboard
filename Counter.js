import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((currentCount) => currentCount + 1);

  const decrement = () => {
    setCount((currentCount) => Math.max(0, currentCount - 1));
  };

  const reset = () => setCount(0);

  return (
    <section className="utility-card" aria-labelledby="counter-heading">
      <div className="card-icon counter-icon" aria-hidden="true">±</div>
      <p className="eyebrow">UTILITY 01</p>
      <h2 id="counter-heading">Counter</h2>
      <p className="card-description">
        Keep track of a value with simple controls.
      </p>

      <div className="value-panel" aria-live="polite">
        <span className="value-label">CURRENT VALUE</span>
        <output className="main-value">{count}</output>
      </div>

      {count === 0 && (
        <p className="status-message" role="status">
          <span className="status-dot" aria-hidden="true" />
          Minimum limit reached
        </p>
      )}

      <div className="button-row">
        <button className="action-button primary-button" onClick={increment}>
          Increment <span aria-hidden="true">＋</span>
        </button>
        <button
          className="action-button secondary-button"
          onClick={decrement}
          disabled={count === 0}
          aria-label="Decrement counter"
        >
          Decrement <span aria-hidden="true">－</span>
        </button>
      </div>
      <button className="reset-button" onClick={reset}>
        Reset counter
      </button>
    </section>
  );
}

export default Counter;
