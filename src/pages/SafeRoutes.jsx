import { useState } from "react";

const routeData = [
  {
    id: 1,
    name: "Route A",
    distance: "8.2 km",
    time: "24 min",
    risk: "high",
    icon: "🔴",
    riskScore: 78,
    description:
      "Shortest route, but passes through a high-risk flood zone.",
  },
  {
    id: 2,
    name: "Route B",
    distance: "9.4 km",
    time: "29 min",
    risk: "medium",
    icon: "🟡",
    riskScore: 48,
    description:
      "Slightly longer route with moderate flood exposure.",
  },
  {
    id: 3,
    name: "Route C",
    distance: "10.1 km",
    time: "31 min",
    risk: "low",
    icon: "🟢",
    riskScore: 22,
    description:
      "Lowest flood exposure among the available routes.",
  },
];

function SafeRoutes() {
  const [from, setFrom] =
    useState("Andheri East");

  const [to, setTo] =
    useState("Saki Naka");

  const [searched, setSearched] =
    useState(false);

  const [selectedRoute, setSelectedRoute] =
    useState(routeData[2]);

  const handleSearch = () => {
    setSearched(true);
    setSelectedRoute(routeData[2]);
  };

  const getRiskClass = (risk) => {
    if (risk === "high") {
      return "route-high";
    }

    if (risk === "medium") {
      return "route-medium";
    }

    return "route-low";
  };

  return (
    <div className="safe-routes-page">

      <div className="container py-5">

        {/* HEADER */}
        <div className="text-center mb-5">

          <span className="badge bg-success px-3 py-2">
            ROUTE SAFETY INTELLIGENCE
          </span>

          <h1 className="display-6 fw-bold mt-3">
            🛣️ Find a Safer Route
          </h1>

          <p className="lead text-muted">
            Compare prototype routes using flood-risk exposure.
          </p>

        </div>

        {/* SEARCH */}
        <div className="route-search-card mb-5">

          <div className="row g-3 align-items-end">

            <div className="col-md-5">

              <label className="form-label fw-semibold">
                Starting Point
              </label>

              <select
                className="form-select form-select-lg"
                value={from}
                onChange={(event) =>
                  setFrom(event.target.value)
                }
              >
                <option>Andheri East</option>
                <option>Bandra</option>
                <option>Powai</option>
                <option>Goregaon</option>
              </select>

            </div>

            <div className="col-md-5">

              <label className="form-label fw-semibold">
                Destination
              </label>

              <select
                className="form-select form-select-lg"
                value={to}
                onChange={(event) =>
                  setTo(event.target.value)
                }
              >
                <option>Saki Naka</option>
                <option>Andheri East</option>
                <option>Powai</option>
                <option>Bandra</option>
              </select>

            </div>

            <div className="col-md-2">

              <button
                className="btn btn-primary btn-lg w-100"
                onClick={handleSearch}
              >
                🔎 Find Routes
              </button>

            </div>

          </div>

        </div>

        {/* RESULTS */}
        {searched && (
          <>
            <div className="d-flex justify-content-between align-items-end mb-4">

              <div>
                <span className="small text-primary fw-bold">
                  ROUTE ANALYSIS
                </span>

                <h3 className="fw-bold mb-0">
                  {from} → {to}
                </h3>
              </div>

              <span className="badge bg-light text-dark">
                3 routes compared
              </span>

            </div>

            <div className="row g-4">

              {routeData.map((route) => (
                <div
                  className="col-lg-4"
                  key={route.id}
                >

                  <button
                    className={`route-card w-100 text-start ${
                      selectedRoute.id === route.id
                        ? "route-selected"
                        : ""
                    }`}
                    onClick={() =>
                      setSelectedRoute(route)
                    }
                  >

                    {route.id === 3 && (
                      <span className="badge bg-success mb-3">
                        ⭐ RECOMMENDED
                      </span>
                    )}

                    <div className="d-flex justify-content-between align-items-start">

                      <div>
                        <p className="small text-muted mb-1">
                          Prototype Route
                        </p>

                        <h4 className="fw-bold mb-1">
                          {route.name}
                        </h4>

                        <p className="text-muted mb-0">
                          {route.distance} • {route.time}
                        </p>
                      </div>

                      <span className="route-icon">
                        {route.icon}
                      </span>

                    </div>

                    <div className="mt-4">

                      <div className="d-flex justify-content-between mb-1">
                        <small className="text-muted">
                          Flood Exposure
                        </small>

                        <strong>
                          {route.riskScore}/100
                        </strong>
                      </div>

                      <div className="progress">
                        <div
                          className={`progress-bar ${
                            route.risk === "high"
                              ? "bg-danger"
                              : route.risk === "medium"
                                ? "bg-warning"
                                : "bg-success"
                          }`}
                          style={{
                            width: `${route.riskScore}%`,
                          }}
                        />
                      </div>

                    </div>

                    <div className="mt-4">

                      <span
                        className={`route-risk-badge ${getRiskClass(
                          route.risk
                        )}`}
                      >
                        {route.icon}{" "}
                        {route.risk === "high"
                          ? "High Risk"
                          : route.risk === "medium"
                            ? "Medium Risk"
                            : "Low Risk"}
                      </span>

                    </div>

                    <p className="small text-muted mt-3 mb-0">
                      {route.description}
                    </p>

                  </button>

                </div>
              ))}

            </div>

            {/* SELECTED ROUTE */}
            <div className="selected-route-card mt-5">

              <div className="row align-items-center">

                <div className="col-lg-8">

                  <span className="small fw-bold text-primary">
                    FLOWSENSE RECOMMENDATION
                  </span>

                  <h2 className="fw-bold mt-2">
                    {selectedRoute.icon}{" "}
                    {selectedRoute.name}
                  </h2>

                  <p className="lead text-muted">
                    {selectedRoute.description}
                  </p>

                  <div className="d-flex flex-wrap gap-2 mt-3">

                    <span className="route-info-badge">
                      📏 {selectedRoute.distance}
                    </span>

                    <span className="route-info-badge">
                      ⏱️ {selectedRoute.time}
                    </span>

                    <span className="route-info-badge">
                      {selectedRoute.icon}{" "}
                      {selectedRoute.risk === "high"
                        ? "High Risk"
                        : selectedRoute.risk === "medium"
                          ? "Medium Risk"
                          : "Low Risk"}
                    </span>

                  </div>

                </div>

                <div className="col-lg-4 mt-4 mt-lg-0">

                  <div className="safety-score">

                    <small>
                      SAFETY SCORE
                    </small>

                    <div className="display-4 fw-bold">
                      {100 -
                        selectedRoute.riskScore}
                    </div>

                    <small>
                      out of 100
                    </small>

                  </div>

                </div>

              </div>

              <div className="recommendation-box mt-4">

                <div className="fs-4">
                  💡
                </div>

                <div>
                  <strong>
                    Why FlowSense recommends this route
                  </strong>

                  <p className="mb-0 mt-1">
                    This route currently has lower flood
                    exposure than the available alternatives.
                  </p>
                </div>

              </div>

            </div>
          </>
        )}

        {/* EMPTY STATE */}
        {!searched && (
          <div className="route-empty-state">

            <div className="display-1">
              🛣️
            </div>

            <h3 className="fw-bold mt-3">
              Ready to find a safer route?
            </h3>

            <p className="text-muted">
              Select your starting point and destination,
              then let FlowSense compare the available
              prototype routes.
            </p>

          </div>
        )}

        {/* NOTE */}
        <div className="alert alert-info mt-5">
          <strong>Prototype note:</strong> Route distances
          and times are demonstration data. In a future
          version, FlowSense can connect to live GPS,
          traffic and routing services.
        </div>

      </div>

    </div>
  );
}

export default SafeRoutes;