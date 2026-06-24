import { useState } from 'react';
import { parseInput } from './utils/parseInput.js';
import { submitBfhl } from './api/bfhl.js';
import Starfield from './components/Starfield.jsx';
import InputPanel from './components/InputPanel.jsx';
import ErrorBanner from './components/ErrorBanner.jsx';
import ResultsPanel from './components/ResultsPanel.jsx';
import './styles/app.css';

const PLACEHOLDER = `A->B, A->C, B->D
X->Y, Y->Z, Z->X
G->H, G->I`;

export default function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setResult(null);

    const data = parseInput(input);
    if (data.length === 0) {
      setError('Please enter at least one edge string (e.g. A->B).');
      return;
    }

    setLoading(true);
    try {
      const response = await submitBfhl(data);
      setResult(response);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <Starfield />
      <div className="app__glow app__glow--left" aria-hidden="true" />
      <div className="app__glow app__glow--right" aria-hidden="true" />

      <header className="header">
        <p className="header__eyebrow">BFHL Hierarchy Explorer</p>
        <h1 className="header__title">Map the stars between nodes</h1>
        <p className="header__subtitle">
          Paste parent-child edges and watch connected trees emerge from the void.
        </p>
      </header>

      <main className="main">
        <InputPanel
          value={input}
          onChange={setInput}
          onSubmit={handleSubmit}
          loading={loading}
          placeholder={PLACEHOLDER}
        />

        {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

        {loading && (
          <div className="loading" role="status" aria-live="polite">
            <div className="loading__orbit">
              <span className="loading__dot" />
              <span className="loading__dot loading__dot--delay" />
            </div>
            <p>Tracing constellations…</p>
          </div>
        )}

        {result && !loading && <ResultsPanel result={result} />}
      </main>

      <footer className="footer">
        <span>POST /bfhl</span>
        <span className="footer__dot">·</span>
        <span>Stateless graph computation</span>
      </footer>
    </div>
  );
}
