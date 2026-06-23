export default function ProgressBar({ value, label, color = 'primary', showValue = true }) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className="progress-bar-wrapper">
      {(label || showValue) && (
        <div className="progress-bar-header">
          {label && <span className="progress-label">{label}</span>}
          {showValue && <span className="progress-value">{clampedValue}%</span>}
        </div>
      )}
      <div className="progress-bar-track">
        <div
          className={`progress-bar-fill progress-bar-fill--${color}`}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  );
}
