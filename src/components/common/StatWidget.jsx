export default function StatWidget({ label, value, icon, trend, color = 'primary' }) {
  return (
    <div className={`stat-widget stat-widget--${color}`}>
      <div className="stat-widget-icon">{icon}</div>
      <div className="stat-widget-content">
        <span className="stat-widget-value">{value}</span>
        <span className="stat-widget-label">{label}</span>
        {trend && <span className="stat-widget-trend">{trend}</span>}
      </div>
    </div>
  );
}
