export default function ErrorBanner({ message, onDismiss }) {
  return (
    <div className="error-banner" role="alert">
      <div className="error-banner__content">
        <span className="error-banner__icon" aria-hidden="true">!</span>
        <p>{message}</p>
      </div>
      <button type="button" className="error-banner__dismiss" onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  );
}
