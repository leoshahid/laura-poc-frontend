import { Lead } from "./types";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "https://laura-poc-backend.onrender.com";

export async function fetchLeads(): Promise<Lead[]> {
  const res = await fetch(`${API_BASE}/leads`);
  if (!res.ok) throw new Error("Failed to fetch leads");
  return res.json();
}

export async function createLead(payload: Omit<Lead, "id">): Promise<Lead> {
  const res = await fetch(`${API_BASE}/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create lead");
  return res.json();
}

export async function updateLead(
  id: number,
  payload: Partial<Omit<Lead, "id">>
): Promise<Lead> {
  const res = await fetch(`${API_BASE}/leads/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update lead");
  return res.json();
}
