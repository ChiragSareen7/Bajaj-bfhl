export default function InputPanel({ value, onChange, onSubmit, loading, placeholder }) {
  return (
    <section className="input-panel">
      <form onSubmit={onSubmit} className="input-panel__form">
        <label htmlFor="edges-input" className="input-panel__label">
          Edge strings
          <span className="input-panel__hint">Comma or newline separated · format X-&gt;Y</span>
        </label>
        <textarea
          id="edges-input"
          className="input-panel__textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={7}
          disabled={loading}
          spellCheck={false}
        />
        <button type="submit" className="input-panel__submit" disabled={loading}>
          {loading ? 'Processing…' : 'Submit to /bfhl'}
        </button>
      </form>
    </section>
  );
}
