import { useState } from "react";
import { saveReport } from "../utils/reportStorage";

function ReportFlooding() {
  const [location, setLocation] =
    useState("Andheri East");

  const [severity, setSeverity] =
    useState("medium");

  const [description, setDescription] =
    useState("");

  const [submitted, setSubmitted] =
    useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!description.trim()) {
      return;
    }

    const report = {
      id: Date.now(),
      location,
      severity,
      description: description.trim(),
      time: new Date().toLocaleTimeString(),
    };

    saveReport(report);

    setSubmitted(true);
    setDescription("");
  };

  const getSeverityText = () => {
    if (severity === "high") {
      return "Road may be unsafe or blocked.";
    }

    if (severity === "medium") {
      return "Water accumulation may affect travel.";
    }

    return "Minor water accumulation reported.";
  };

  return (
    <div className="report-page">

      <div className="container py-5">

        {/* Header */}
        <div className="text-center mb-5">

          <span className="badge bg-danger px-3 py-2">
            CITIZEN INTELLIGENCE
          </span>

          <h1 className="display-6 fw-bold mt-3">
            📝 Report Flooding
          </h1>

          <p className="lead text-muted">
            Help FlowSense understand what is
            happening in your area.
          </p>

        </div>

        <div className="row g-4 align-items-start">

          {/* FORM */}
          <div className="col-lg-7">

            <div className="form-card">

              <h3 className="fw-bold">
                Submit a Flood Report
              </h3>

              <p className="text-muted">
                Provide a few details about the
                current condition.
              </p>

              <form onSubmit={handleSubmit}>

                {/* Location */}
                <div className="mb-4">

                  <label className="form-label fw-semibold">
                    📍 Location
                  </label>

                  <select
                    className="form-select form-select-lg"
                    value={location}
                    onChange={(event) =>
                      setLocation(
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

                </div>

                {/* Severity */}
                <div className="mb-4">

                  <label className="form-label fw-semibold">
                    Flood Severity
                  </label>

                  <div className="row g-3">

                    <div className="col-md-4">

                      <button
                        type="button"
                        className={`severity-option ${
                          severity === "low"
                            ? "severity-selected-low"
                            : ""
                        }`}
                        onClick={() =>
                          setSeverity("low")
                        }
                      >
                        <span>🟢</span>
                        <strong>Low</strong>
                        <small>
                          Minor accumulation
                        </small>
                      </button>

                    </div>

                    <div className="col-md-4">

                      <button
                        type="button"
                        className={`severity-option ${
                          severity === "medium"
                            ? "severity-selected-medium"
                            : ""
                        }`}
                        onClick={() =>
                          setSeverity("medium")
                        }
                      >
                        <span>🟡</span>
                        <strong>Medium</strong>
                        <small>
                          Waterlogging
                        </small>
                      </button>

                    </div>

                    <div className="col-md-4">

                      <button
                        type="button"
                        className={`severity-option ${
                          severity === "high"
                            ? "severity-selected-high"
                            : ""
                        }`}
                        onClick={() =>
                          setSeverity("high")
                        }
                      >
                        <span>🔴</span>
                        <strong>High</strong>
                        <small>
                          Road blocked
                        </small>
                      </button>

                    </div>

                  </div>
                </div>

                {/* Description */}
                <div className="mb-4">

                  <div className="d-flex justify-content-between">

                    <label className="form-label fw-semibold">
                      Describe the situation
                    </label>

                    <small className="text-muted">
                      {description.length}/200
                    </small>

                  </div>

                  <textarea
                    className="form-control"
                    rows="5"
                    maxLength="200"
                    placeholder="Example: Water has accumulated near the junction."
                    value={description}
                    onChange={(event) =>
                      setDescription(
                        event.target.value
                      )
                    }
                  />

                </div>

                <button
                  type="submit"
                  className="btn btn-danger btn-lg w-100"
                  disabled={!description.trim()}
                >
                  🚨 Submit Flood Report
                </button>

              </form>

              {/* Success */}
              {submitted && (
                <div className="alert alert-success mt-4 mb-0">

                  <strong>
                    ✅ Report submitted successfully!
                  </strong>

                  <br />

                  <small>
                    Your report has been saved and
                    is now part of FlowSense.
                  </small>

                </div>
              )}

            </div>

          </div>

          {/* Preview */}
          <div className="col-lg-5">

            <div className="preview-card">

              <span className="small fw-bold text-primary">
                LIVE PREVIEW
              </span>

              <h3 className="fw-bold mt-2">
                FlowSense Report
              </h3>

              <div className="preview-location mt-4">

                <span className="preview-icon">
                  📍
                </span>

                <div>
                  <small className="text-muted">
                    Selected Area
                  </small>

                  <h5 className="fw-bold mb-0">
                    {location}
                  </h5>
                </div>

              </div>

              <div className="preview-severity mt-3">

                <div className="fs-2">
                  {severity === "high"
                    ? "🔴"
                    : severity === "medium"
                      ? "🟡"
                      : "🟢"}
                </div>

                <div>

                  <small className="text-muted">
                    Severity
                  </small>

                  <h5 className="fw-bold mb-0 text-capitalize">
                    {severity} Risk
                  </h5>

                  <small className="text-muted">
                    {getSeverityText()}
                  </small>

                </div>

              </div>

              <div className="preview-description mt-4">

                <small className="text-muted">
                  Observation
                </small>

                <p className="mt-1 mb-0">
                  {description ||
                    "Your report description will appear here..."}
                </p>

              </div>

              <div className="mt-4">

                <small className="text-muted">
                  Storage
                </small>

                <div className="mt-2">
                  <span className="badge bg-success">
                    💾 Saved locally
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ReportFlooding;