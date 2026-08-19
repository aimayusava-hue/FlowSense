import { useState } from "react";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import ReportFlooding from "./pages/ReportFlooding";
import RiskMap from "./pages/RiskMap";
import SafeRoutes from "./pages/SafeRoutes";
import About from "./pages/About";

function App() {
  const [currentPage, setCurrentPage] =
    useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "report":
        return (
          <ReportFlooding
            onNavigate={setCurrentPage}
          />
        );

      case "map":
        return (
          <RiskMap
            onNavigate={setCurrentPage}
          />
        );

      case "routes":
        return (
          <SafeRoutes
            onNavigate={setCurrentPage}
          />
        );

      case "about":
        return <About />;

      case "dashboard":
      default:
        return (
          <Dashboard
            onNavigate={setCurrentPage}
          />
        );
    }
  };

  return (
    <div className="app">

      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="flowsense-footer">
        <div className="container">

          <div className="row align-items-center g-3">

            <div className="col-md-7">
              <h6 className="mb-1">
                🌧️ FlowSense
              </h6>

              <p className="mb-0">
                Hyperlocal Urban Flood Intelligence
              </p>
            </div>

            <div className="col-md-5 text-md-end">

              <p className="mb-1">
                SDG 11 • SDG 13
              </p>

              <small>
                React Microproject
              </small>

            </div>

          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;