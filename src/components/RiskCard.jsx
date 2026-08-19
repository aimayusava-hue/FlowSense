function RiskCard({ risk, rainfall, selectedArea }) {
  return (
    <div className={`dashboard-card ${risk.className}`}>

      <div className="d-flex justify-content-between align-items-start">

        <div>
          <p className="small text-muted mb-1">
            Current Flood Risk
          </p>

          <h3 className="fw-bold mb-1">
            {risk.icon} {risk.label}
          </h3>

          <p className="small text-muted mb-0">
            📍 {selectedArea}
          </p>
        </div>

        <div className="status-icon">
          {risk.icon}
        </div>

      </div>

      <div className="mt-4">

        <div className="d-flex justify-content-between mb-1">
          <span className="small text-muted">
            Risk Score
          </span>

          <strong>
            {risk.score}/100
          </strong>
        </div>

        <div className="progress">
          <div
            className={`progress-bar ${risk.progressClass}`}
            style={{
              width: `${risk.score}%`,
            }}
          />
        </div>

      </div>

      <p className="small text-muted mt-3 mb-0">
        Rainfall: {rainfall} mm
      </p>

    </div>
  );
}

export default RiskCard;