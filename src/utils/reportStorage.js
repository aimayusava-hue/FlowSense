const STORAGE_KEY = "flowsenseReports";

export function getReports() {
  return (
    JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    ) || []
  );
}

export function saveReport(report) {
  const oldReports = getReports();

  const updatedReports = [
    report,
    ...oldReports,
  ];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedReports)
  );

  window.dispatchEvent(
    new Event("flowsense-report-added")
  );

  return updatedReports;
}

export function clearReports() {
  localStorage.removeItem(STORAGE_KEY);

  window.dispatchEvent(
    new Event("flowsense-report-added")
  );
}