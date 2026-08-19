import { useEffect, useState } from "react";
import { getReports } from "../utils/reportStorage";

const zones = [
  {
    id: 1,
    name: "Andheri East",
    risk: "high",
    icon: "🔴",
    rainfall: 82,
    description:
      "Heavy waterlogging reported near the main junction.",
    position: "zone-map-red",
  },
  {
    id: 2,
    name: "Saki Naka",
    risk: "medium",
    icon: "🟡",
    rainfall: 58,
    description:
      "Water accumulation reported on the main road.",
    position: "zone-map-yellow",
  },
  {
    id: 3,
    name: "Bandra",
    risk: "low",
    icon: "🟢",
    rainfall: 28,
    description:
      "Minor water accumulation. Roads currently passable.",
    position: "zone-map-green",
  },
  {
    id: 4,
    name: "Powai",
    risk: "medium",
    icon: "🟡",
    rainfall: 51,
    description:
      "Moderate water accumulation reported.",
    position: "zone-map-yellow-two",
  },
  {
    id: 5,
    name: "Goregaon",
    risk: "low",
    icon: "🟢",
    rainfall: 24,
    description:
      "Low flood risk under current simulated conditions.",
    position: "zone-map-green-two",
  },
];

function RiskMap({ onNavigate }) {
  const [selectedZone, setSelectedZone] =
    useState(zones[0]);

  const [filter, setFilter] =
    useState("all");

  const [reports, setReports] =
    useState(getReports());

  // Load and refresh reports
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

  // Filter zones
  const filteredZones =
    filter === "all"
      ? zones
      : zones.filter(
          (zone) => zone.risk === filter
        );

  // Reports for selected zone
  const selectedZoneReports =
    reports.filter(
      (report) =>
        report.location === selectedZone.name
    );

  const reportCount =
    selectedZoneReports.length;

  // Dynamic risk wording based on
  // actual citizen reports
  const getZoneStatus = () => {
    if (reportCount >= 3) {
      return {
        label: "Flood Risk",
        icon: "🔴",
        className: "text-danger",
      };
    }

    if (reportCount >= 1) {
      return {
        label: "Water Accumulation",
        icon: "🟡",
        className: "text-warning",
      };
    }

    if (selectedZone.risk === "high") {
      return {
        label: "Flood Risk",
        icon: "🔴",
        className: "text-danger",
      };
    }

    if (selectedZone.risk === "medium") {
      return {
        label: "Water Accumulation",
        icon: "🟡",
        className: "text-warning",
      };
    }

    return {
      label: "Safe",
      icon: "🟢",
      className: "text-success",
    };
  };

  const zoneStatus = getZoneStatus();

  return (
    <div className="risk-map-page">

      <div className="container py-5">

        {/* =========================
            HEADER
        ========================= */}

        <div className="text-center mb-5">

          <span className="badge bg-warning text-dark px-3 py-2">
            FLOOD INTELLIGENCE
          </span>

          <h1 className="display-6 fw-bold mt-3">
            🗺️ Interactive Risk Map
          </h1>

          <p className="lead text-muted">
            Explore urban areas based on current
            flood-risk conditions.
          </p>

        </div>


        {/* =========================
            FILTERS
        ========================= */}

        <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">

          <button
            className={`btn ${
              filter === "all"
                ? "btn-dark"
                : "btn-outline-dark"
            }`}
            onClick={() =>
              setFilter("all")
            }
          >
            All Zones
          </button>

          <button
            className={`btn ${
              filter === "high"
                ? "btn-danger"
                : "btn-outline-danger"
            }`}
            onClick={() =>
              setFilter("high")
            }
          >
            🔴 High Risk
          </button>

          <button
            className={`btn ${
              filter === "medium"
                ? "btn-warning"
                : "btn-outline-warning"
            }`}
            onClick={() =>
              setFilter("medium")
            }
          >
            🟡 Water Accumulation
          </button>

          <button
            className={`btn ${
              filter === "low"
                ? "btn-success"
                : "btn-outline-success"
            }`}
            onClick={() =>
              setFilter("low")
            }
          >
            🟢 Safe
          </button>

        </div>


        {/* =========================
            MAP + DETAILS
        ========================= */}

        <div className="row g-4">

          {/* MAP */}
          <div className="col-lg-8">

            <div className="map-section-card">

              <div className="d-flex justify-content-between align-items-center mb-3">

                <div>

                  <span className="small text-primary fw-bold">
                    HYPERLOCAL VIEW
                  </span>

                  <h3 className="fw-bold mb-0">
                    Urban Flood Zones
                  </h3>

                </div>

                <span className="badge bg-light text-dark">
                  {filteredZones.length} zones
                </span>

              </div>


              <div className="interactive-city-map">

                {/* Decorative roads */}
                <div className="road road-1"></div>
                <div className="road road-2"></div>
                <div className="road road-3"></div>
                <div className="road road-4"></div>


                {/* Markers */}
                {filteredZones.map((zone) => (

                  <button
                    key={zone.id}
                    className={`map-marker ${zone.position} ${
                      selectedZone.id === zone.id
                        ? "map-marker-selected"
                        : ""
                    }`}
                    onClick={() =>
                      setSelectedZone(zone)
                    }
                    title={zone.name}
                  >
                    {zone.icon}
                  </button>

                ))}


                {/* Labels */}
                <span className="city-label label-zone-1">
                  Andheri
                </span>

                <span className="city-label label-zone-2">
                  Saki Naka
                </span>

                <span className="city-label label-zone-3">
                  Bandra
                </span>

                <span className="city-label label-zone-4">
                  Powai
                </span>

                <span className="city-label label-zone-5">
                  Goregaon
                </span>

              </div>


              {/* Legend */}
              <div className="d-flex flex-wrap gap-3 mt-3 small">

                <span>
                  🟢 Safe
                </span>

                <span>
                  🟡 Water Accumulation
                </span>

                <span>
                  🔴 Flood Risk
                </span>

              </div>

            </div>

          </div>


          {/* DETAILS */}
          <div className="col-lg-4">

            <div className="zone-details-card">

              <span className="small fw-bold text-primary">
                SELECTED ZONE
              </span>

              <h3 className="fw-bold mt-2">
                {zoneStatus.icon}{" "}
                {selectedZone.name}
              </h3>


              {/* Status */}
              <div className="zone-status mt-4">

                <div className="display-5">
                  {zoneStatus.icon}
                </div>

                <h4 className={`fw-bold mt-2 ${zoneStatus.className}`}>
                  {zoneStatus.label}
                </h4>

              </div>


              {/* Information */}
              <div className="mt-4">

                <div className="info-row">
                  <span>
                    Citizen Reports
                  </span>

                  <strong>
                    {reportCount}
                  </strong>
                </div>


                <div className="info-row">
                  <span>
                    Simulated Rainfall
                  </span>

                  <strong>
                    {selectedZone.rainfall} mm
                  </strong>
                </div>


                <div className="info-row">
                  <span>
                    Prototype Risk
                  </span>

                  <strong className="text-capitalize">
                    {selectedZone.risk}
                  </strong>
                </div>

              </div>


              {/* Observation */}
              <div className="mt-4 observation-box">

                <small className="observation-label">
                  Current observation
                </small>

                <p className="mb-0 mt-1 observation-text">
                  {selectedZone.description}
                </p>

              </div>


              {/* Community report notice */}
              <div className="mt-3">

                {reportCount > 0 ? (

                  <div className="alert alert-danger py-2 mb-0">

                    <small>
                      ⚠️ {reportCount} citizen report
                      {reportCount !== 1 ? "s" : ""}
                      {" "}detected in this area.
                    </small>

                  </div>

                ) : (

                  <div className="alert alert-light py-2 mb-0">

                    <small>
                      No citizen reports for this
                      area yet.
                    </small>

                  </div>

                )}

              </div>


              {/* Route */}
              <button
                className="btn btn-primary w-100 mt-4"
                onClick={() =>
                  onNavigate("routes")
                }
              >
                🛣️ Check Safer Route
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RiskMap;