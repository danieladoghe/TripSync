const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export const api = async (path: string, opts: RequestInit = {}) => {
  const token = localStorage.getItem("token");
  const headers: any = { "Content-Type": "application/json", ...(opts.headers || {}) };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${API}${path}`, { ...opts, headers });
  if (!res.ok) {
    let msg = "Request failed";
    try { msg = (await res.json()).message || msg; } catch {}
    throw new Error(msg);
  }
  return res.json();
};