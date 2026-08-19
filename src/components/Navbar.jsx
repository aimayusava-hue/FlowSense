function Navbar({ currentPage, setCurrentPage }) {
  const navItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "🏠",
    },
    {
      id: "report",
      label: "Report Flooding",
      icon: "📝",
    },
    {
      id: "map",
      label: "Risk Map",
      icon: "🗺️",
    },
    {
      id: "routes",
      label: "Safe Routes",
      icon: "🛣️",
    },
    {
      id: "about",
      label: "About",
      icon: "ℹ️",
    },
  ];

  return (
    <nav className="navbar navbar-expand-lg flowsense-navbar">
      <div className="container">

        {/* Brand */}
        <button
          className="navbar-brand flowsense-brand"
          onClick={() =>
            setCurrentPage("dashboard")
          }
        >
          <span className="brand-icon">
            🌧️
          </span>

          <span>
            <strong>
              FlowSense
            </strong>

            <small>
              Urban Flood Intelligence
            </small>
          </span>
        </button>

        {/* Mobile button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#flowsenseNavbar"
          aria-controls="flowsenseNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div
          className="collapse navbar-collapse"
          id="flowsenseNavbar"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">

            {navItems.map((item) => (
              <li
                className="nav-item"
                key={item.id}
              >
                <button
                  onClick={() =>
                    setCurrentPage(item.id)
                  }
                  className={`nav-link flowsense-nav-link ${
                    currentPage === item.id
                      ? "active"
                      : ""
                  }`}
                >
                  <span>
                    {item.icon}
                  </span>

                  {item.label}
                </button>
              </li>
            ))}

            {/* Report shortcut */}
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <button
                onClick={() =>
                  setCurrentPage("report")
                }
                className="btn btn-danger flowsense-report-btn"
              >
                🚨 Report
              </button>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;