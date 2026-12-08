import React from "react";
import Counter from "./components/Counter";
import RandomNumber from "./components/RandomNumber";

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-badge">REACT PRACTICE PROJECT</div>
        <h1>Utility Dashboard</h1>
        <p className="subtitle">
          Small tools, simple interactions, and a little React state magic.
        </p>
      </header>

      <main className="dashboard" aria-label="Utility dashboard">
        <Counter />
        <RandomNumber />
      </main>

      <footer className="site-footer">
        Built with React <span aria-hidden="true">·</span> Powered by useState
      </footer>
    </div>
  );
}

export default App;
