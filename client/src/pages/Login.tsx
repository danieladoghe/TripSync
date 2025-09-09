import { useState } from "react";
import { api } from "../lib/api";
import { setAuth } from "../lib/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Email and password are required"); return; }
    setLoading(true);
    try {
      const res = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      setAuth(res.token);
      window.location.href = "/app";
    } catch (err: any) { setError(err.message || "Login failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-lg shadow p-6 grid gap-3">
        <h2 className="text-xl font-semibold">Login</h2>
        <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button disabled={loading} className="mt-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded px-4 py-2">{loading ? "Signing in…" : "Login"}</button>
      </form>
    </div>
  );
}