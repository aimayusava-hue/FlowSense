function About() {
  return (
    <div className="about-page">

      <div className="container py-5">

        {/* Header */}
        <div className="text-center mb-5">

          <span className="badge bg-primary px-3 py-2">
            ABOUT FLOWSENSE
          </span>

          <h1 className="display-6 fw-bold mt-3">
            🌧️ FlowSense
          </h1>

          <p className="lead text-muted">
            Hyperlocal Urban Flood Intelligence
          </p>

          <p className="text-muted mx-auto about-intro">
            Don't just predict rain.
            Predict where rain becomes a problem.
          </p>

        </div>


        {/* About */}
        <div className="row g-4">

          <div className="col-lg-7">

            <div className="section-card h-100">

              <span className="small text-primary fw-bold">
                PROJECT OVERVIEW
              </span>

              <h3 className="fw-bold mt-2">
                What is FlowSense?
              </h3>

              <p className="text-muted mt-3">
                FlowSense is an interactive React prototype
                designed to identify where rainfall may become
                a real urban flooding problem.
              </p>

              <p className="text-muted">
                It combines simulated rainfall conditions
                with citizen-generated flood reports and
                converts them into simple risk categories.
              </p>

              <div className="p-3 bg-light rounded mt-4">

                <strong>
                  Core idea
                </strong>

                <p className="mb-0 mt-1 text-muted">
                  Rainfall + Citizen Reports → Risk →
                  Safer Decision
                </p>

              </div>

            </div>

          </div>


          <div className="col-lg-5">

            <div className="section-card h-100">

              <span className="small text-primary fw-bold">
                TECHNOLOGY
              </span>

              <h3 className="fw-bold mt-2">
                Simple Stack
              </h3>

              <div className="d-flex flex-wrap gap-2 mt-4">

                <span className="badge bg-primary px-3 py-2">
                  React
                </span>

                <span className="badge bg-dark px-3 py-2">
                  JavaScript
                </span>

                <span className="badge bg-info text-dark px-3 py-2">
                  Bootstrap
                </span>

                <span className="badge bg-secondary px-3 py-2">
                  CSS
                </span>

                <span className="badge bg-success px-3 py-2">
                  localStorage
                </span>

              </div>

              <p className="small text-muted mt-4">
                No external APIs or database are required
                for this academic prototype.
              </p>

            </div>

          </div>

        </div>


        {/* SDGs */}
        <div className="row g-4 mt-1">

          <div className="col-md-6">

            <div className="sdg-card sdg-11">

              <div className="fs-1">
                🏙️
              </div>

              <h4 className="fw-bold mt-2">
                SDG 11
              </h4>

              <h6 className="fw-semibold">
                Sustainable Cities and Communities
              </h6>

              <p className="text-muted mb-0">
                FlowSense supports safer and more resilient
                urban communities by making flood-risk
                information easier to understand.

              </p>

            </div>

          </div>


          <div className="col-md-6">

            <div className="sdg-card sdg-13">

              <div className="fs-1">
                🌍
              </div>

              <h4 className="fw-bold mt-2">
                SDG 13
              </h4>

              <h6 className="fw-semibold">
                Climate Action
              </h6>

              <p className="text-muted mb-0">
                FlowSense demonstrates how digital
                technology can support community response
                to climate-related rainfall and flooding.

              </p>

            </div>

          </div>

        </div>


        {/* Motto */}
        <div className="text-center mt-5">

          <div className="quote-box">

            <p className="mb-0">
              “Don't just predict rain.
              Predict where rain becomes a problem.”
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default About;