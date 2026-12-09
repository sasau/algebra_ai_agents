export default function Mark({ mark, className = '' }) {
  return (
    <svg className={`mark mark--${mark.toLowerCase()} ${className}`} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {mark === 'X' ? (
        <path d="M22 22 58 58M58 22 22 58" />
      ) : (
        <circle cx="40" cy="40" r="25" />
      )}
    </svg>
  );
}
