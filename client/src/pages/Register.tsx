import { useState } from "react";
import { api } from "../lib/api";
import { setAuth } from "../lib/auth";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [handle, setHandle] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password || !handle || !displayName) {
      setError("All fields are required");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Enter a valid email");
      return;
    }
    try {
      const res = await api("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password, handle, displayName })
      });
      setAuth(res.token);
      window.location.href = "/account";
    } catch (err: any) {
      setError(err.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-lg shadow p-6 grid gap-3">
        <h2 className="text-xl font-semibold">Create Account</h2>
        <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Handle (username)" value={handle} onChange={e => setHandle(e.target.value)} />
        <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Display name" value={displayName} onChange={e => setDisplayName(e.target.value)} />
        <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2">Register</button>
      </form>
    </div>
  );
}