export function calculateRisk(rainfall, reports, selectedArea) {
  // -----------------------------
  // 1. Rainfall score
  // -----------------------------

  const rainfallScore = rainfall;


  // -----------------------------
  // 2. Get reports for this area
  // -----------------------------

  const areaReports = reports.filter(
    (report) => report.location === selectedArea
  );


  // -----------------------------
  // 3. Calculate citizen report score
  // -----------------------------

  let reportScore = 0;

  areaReports.forEach((report) => {
    if (report.severity === "high") {
      reportScore += 35;
    } else if (report.severity === "medium") {
      reportScore += 20;
    } else {
      reportScore += 10;
    }
  });


  // Maximum report score is 100
  reportScore = Math.min(reportScore, 100);


  // -----------------------------
  // 4. Final weighted score
  // -----------------------------

  const finalScore = Math.round(
    rainfallScore * 0.5 +
    reportScore * 0.5
  );


  // -----------------------------
  // 5. Risk classification
  // -----------------------------

  if (finalScore >= 70) {
    return {
      score: finalScore,
      level: "HIGH",
      label: "Flood Risk",
      icon: "🔴",
      className: "risk-high",
      progressClass: "bg-danger",
      message:
        "Heavy rainfall and local flood reports indicate serious risk.",
      rainfallScore,
      reportScore,
      reportCount: areaReports.length,
    };
  }


  if (finalScore >= 40) {
    return {
      score: finalScore,
      level: "MEDIUM",
      label: "Water Accumulation",
      icon: "🟡",
      className: "risk-medium",
      progressClass: "bg-warning",
      message:
        "Current conditions indicate possible water accumulation.",
      rainfallScore,
      reportScore,
      reportCount: areaReports.length,
    };
  }


  return {
    score: finalScore,
    level: "LOW",
    label: "Safe",
    icon: "🟢",
    className: "risk-low",
    progressClass: "bg-success",
    message:
      "Current conditions appear relatively safe.",
    rainfallScore,
    reportScore,
    reportCount: areaReports.length,
  };
}