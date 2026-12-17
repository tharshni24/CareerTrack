export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="panel error" role="alert">
      <p>{message}</p>
      {onRetry && <button className="button" onClick={onRetry}>Try again</button>}
    </div>
  );
}
