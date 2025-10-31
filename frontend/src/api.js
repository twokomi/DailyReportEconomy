const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export async function fetchReports(kind, mode){
  const m = mode ? `&mode=${mode}` : "";
  const url = kind ? `${API_BASE}/reports?kind=${kind}${m}` : `${API_BASE}/reports`;
  const r = await fetch(url);
  return r.json();
}

export async function createReport(kind, mode){
  const r = await fetch(`${API_BASE}/report`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, mode })
  });
  return r.json();
}

export async function health(){
  const r = await fetch(`${API_BASE}/health`);
  return r.json();
}
