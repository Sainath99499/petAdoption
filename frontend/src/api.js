const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

export const getPets = async () => {
  const res = await fetch(`${API_BASE}/api/pets`);
  return res.json();
};

export const createPet = async (payload) => {
  const res = await fetch(`${API_BASE}/api/pets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
};

export const adoptPet = async (id) => {
  const res = await fetch(`${API_BASE}/api/pets/${id}/adopt`, { method: "PUT" });
  return res.json();
};
