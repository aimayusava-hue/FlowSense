import { useEffect, useState } from "react";
import RiskCard from "../components/RiskCard";
import { calculateRisk } from "../utils/riskEngine";
import { getReports } from "../utils/reportStorage";

function Dashboard({ onNavigate }) {
  const [rainfall, setRainfall] = useState(42);

  const [selectedArea, setSelectedArea] =
    useState("Andheri East");

  const [reports, setReports] =
    useState(getReports());

  // Refresh reports whenever a new report is submitted
  useEffect(() => {
    const refreshReports = () => {
      setReports(getReports());
    };

    window.addEventListener(
      "flowsense-report-added",
      refreshReports
    );

    return () => {
      window.removeEventListener(
        "flowsense-report-added",
        refreshReports
      );
    };
  }, []);

  // Calculate risk using rainfall + citizen reports
  const risk = calculateRisk(
    rainfall,
    reports,
    selectedArea
  );

  // Overall report statistics
  const highReports = reports.filter(
    (report) => report.severity === "high"
  ).length;

  const mediumReports = reports.filter(
    (report) => report.severity === "medium"
  ).length;

  const lowReports = reports.filter(
    (report) => report.severity === "low"
  ).length;

  const totalReports = reports.length;

  // Rainfall controls
  const increaseRain = () => {
    setRainfall((current) =>
      Math.min(current + 10, 100)
    );
  };

  const decreaseRain = () => {
    setRainfall((current) =>
      Math.max(current - 10, 0)
    );
  };

  const resetRain = () => {
    setRainfall(42);
  };

  const simulateHeavyRain = () => {
    setRainfall(80);
  };

  return (
    <div className="dashboard-page">

      {/* =========================
          HERO SECTION
      ========================= */}

      <section className="hero-section">
        <div className="container py-5">

          <div className="row align-items-center">

            <div className="col-lg-7">

              <span className="badge bg-primary mb-3 px-3 py-2">
                🌧️ Hyperlocal Urban Flood Intelligence
              </span>

              <h1 className="display-4 fw-bold">
                Don't just predict rain.
              </h1>

              <h2 className="fw-semibold text-secondary">
                Predict where rain becomes a problem.
              </h2>

              <p className="lead text-muted mt-3">
                FlowSense combines rainfall conditions
                and citizen observations to identify
                areas where urban flooding may become
                a problem.
              </p>

              <div className="d-flex flex-wrap gap-2 mt-4">

                <button
                  className="btn btn-danger px-4"
                  onClick={() =>
                    onNavigate("report")
                  }
                >
                  📝 Report Flooding
                </button>

                <button
                  className="btn btn-outline-primary px-4"
                  onClick={() =>
                    onNavigate("routes")
                  }
                >
                  🛣️ Find Safer Route
                </button>

              </div>

            </div>

            <div className="col-lg-5 mt-4 mt-lg-0">

              <div className="hero-status-card">

                <p className="text-muted mb-1">
                  Current Monitoring Status
                </p>

                <h3 className="fw-bold">
                  {risk.icon} {risk.label}
                </h3>

                <p className="text-muted mb-2">
                  {risk.message}
                </p>

                <div className="d-flex justify-content-between small">
                  <span>Risk Score</span>

                  <strong>
                    {risk.score}/100
                  </strong>
                </div>

                <div className="progress mt-2">
                  <div
                    className={`progress-bar ${risk.progressClass}`}
                    style={{
                      width: `${risk.score}%`,
                    }}
                  />
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================
          MAIN STATUS CARDS
      ========================= */}

      <section className="container py-4">

        <div className="row g-4">

          {/* Risk Card */}
          <div className="col-md-4">

            <RiskCard
              risk={risk}
              rainfall={rainfall}
              selectedArea={selectedArea}
            />

          </div>


          {/* Rainfall */}
          <div className="col-md-4">

            <div className="dashboard-card">

              <p className="small text-muted mb-1">
                Rainfall Simulation
              </p>

              <h2 className="fw-bold">
                🌧️ {rainfall}
                <span className="fs-6 text-muted">
                  {" "}mm
                </span>
              </h2>

              <p className="small text-muted">
                Rainfall factor:
                {" "}
                <strong>
                  {risk.rainfallScore}/100
                </strong>
              </p>

              <div className="progress mt-3">
                <div
                  className={`progress-bar ${risk.progressClass}`}
                  style={{
                    width: `${rainfall}%`,
                  }}
                />
              </div>

              <div className="d-flex justify-content-between mt-3">

                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={decreaseRain}
                >
                  −
                </button>

                <button
                  className="btn btn-primary btn-sm"
                  onClick={increaseRain}
                >
                  + Rain
                </button>

                <button
                  className="btn btn-outline-dark btn-sm"
                  onClick={resetRain}
                >
                  Reset
                </button>

              </div>

              <button
                className="btn btn-danger btn-sm w-100 mt-3"
                onClick={simulateHeavyRain}
              >
                🚨 Simulate Heavy Rain
              </button>

            </div>

          </div>


          {/* Selected Area */}
          <div className="col-md-4">

            <div className="dashboard-card">

              <p className="small text-muted mb-1">
                Selected Area
              </p>

              <h4 className="fw-bold">
                📍 {selectedArea}
              </h4>

              <p className="small text-muted">
                FlowSense intelligence for this area
              </p>

              <select
                className="form-select mt-3"
                value={selectedArea}
                onChange={(event) =>
                  setSelectedArea(
                    event.target.value
                  )
                }
              >
                <option>Andheri East</option>
                <option>Saki Naka</option>
                <option>Bandra</option>
                <option>Powai</option>
                <option>Goregaon</option>
              </select>

              <div className="mt-3 p-3 rounded bg-light">

                <div className="d-flex justify-content-between">
                  <span>Risk Score</span>
                  <strong>
                    {risk.score}/100
                  </strong>
                </div>

                <div className="d-flex justify-content-between mt-2">
                  <span>Citizen Reports</span>
                  <strong>
                    {risk.reportCount}
                  </strong>
                </div>

                <div className="d-flex justify-content-between mt-2">
                  <span>Report Factor</span>
                  <strong>
                    {risk.reportScore}/100
                  </strong>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          RISK MODEL
      ========================= */}

      <section className="container pb-4">

        <div className="section-card">

          <div className="row align-items-center">

            <div className="col-lg-7">

              <span className="small text-primary fw-bold">
                EXPLAINABLE RISK MODEL
              </span>

              <h3 className="fw-bold mt-1">
                How FlowSense calculates risk
              </h3>

              <p className="text-muted mb-0">
                The prototype combines rainfall and
                citizen observations using a simple
                weighted scoring model.
              </p>

            </div>

            <div className="col-lg-5 mt-4 mt-lg-0">

              <div className="risk-formula-box">

                <p className="mb-2">
                  Rainfall Factor
                  <strong className="float-end">
                    50%
                  </strong>
                </p>

                <p className="mb-2">
                  Citizen Report Factor
                  <strong className="float-end">
                    50%
                  </strong>
                </p>

                <hr />

                <p className="mb-0 fw-bold">
                  Final Risk Score
                  <strong className="float-end">
                    {risk.score}/100
                  </strong>
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          STATISTICS
      ========================= */}

      <section className="container pb-4">

        <div className="row g-4">

          <div className="col-6 col-lg-3">
            <div className="stat-card bg-danger-subtle">
              <span>🔴</span>

              <h2>
                {highReports}
              </h2>

              <p>
                High Risk Reports
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="stat-card bg-warning-subtle">
              <span>🟡</span>

              <h2>
                {mediumReports}
              </h2>

              <p>
                Water Accumulation
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="stat-card bg-success-subtle">
              <span>🟢</span>

              <h2>
                {lowReports}
              </h2>

              <p>
                Low Risk Reports
              </p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="stat-card bg-primary-subtle">
              <span>👥</span>

              <h2>
                {totalReports}
              </h2>

              <p>
                Citizen Reports
              </p>
            </div>
          </div>

        </div>

      </section>


      {/* =========================
          RECENT REPORTS
      ========================= */}

      <section className="container pb-5">

        <div className="section-card">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>
              <span className="small text-primary fw-bold">
                COMMUNITY INTELLIGENCE
              </span>

              <h3 className="fw-bold mb-0">
                Recent Flood Reports
              </h3>
            </div>

            <span className="badge bg-primary">
              {totalReports} total
            </span>

          </div>

          {reports.length === 0 ? (

            <div className="alert alert-light mb-0">
              No citizen reports yet.
              <br />

              Go to{" "}
              <strong>
                Report Flooding
              </strong>{" "}
              to add one.
            </div>

          ) : (

            <div className="list-group">

              {reports.slice(0, 5).map(
                (report) => (

                  <div
                    key={report.id}
                    className="list-group-item py-3"
                  >

                    <div className="d-flex align-items-start gap-3">

                      <span className="fs-4">
                        {report.severity === "high"
                          ? "🔴"
                          : report.severity === "medium"
                            ? "🟡"
                            : "🟢"}
                      </span>

                      <div className="flex-grow-1">

                        <div className="d-flex justify-content-between flex-wrap gap-2">

                          <strong>
                            📍 {report.location}
                          </strong>

                          <small className="text-muted">
                            {report.time}
                          </small>

                        </div>

                        <p className="mb-0 mt-1 text-muted">
                          {report.description}
                        </p>

                      </div>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </section>


      {/* =========================
          QUICK ACTIONS
      ========================= */}

      <section className="container pb-5">

        <div className="section-card">

          <div className="text-center mb-4">

            <span className="small text-primary fw-bold">
              TAKE ACTION
            </span>

            <h3 className="fw-bold mt-1">
              What would you like to do?
            </h3>

          </div>

          <div className="row g-3">

            <div className="col-md-4">

              <button
                className="action-card action-report w-100"
                onClick={() =>
                  onNavigate("report")
                }
              >
                <span>📝</span>

                <strong>
                  Report Flooding
                </strong>

                <small>
                  Tell us what is happening.
                </small>
              </button>

            </div>

            <div className="col-md-4">

              <button
                className="action-card action-route w-100"
                onClick={() =>
                  onNavigate("routes")
                }
              >
                <span>🛣️</span>

                <strong>
                  Find Safer Route
                </strong>

                <small>
                  Compare flood exposure.
                </small>
              </button>

            </div>

            <div className="col-md-4">

              <button
                className="action-card action-alert w-100"
                onClick={() => {
                  setRainfall(80);
                }}
              >
                <span>🚨</span>

                <strong>
                  Activate Alert
                </strong>

                <small>
                  Simulate emergency conditions.
                </small>
              </button>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;