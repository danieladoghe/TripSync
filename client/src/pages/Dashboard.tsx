import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(true);
    api("/trips").then(setTrips).catch((e) => setError(e.message || "Failed to load"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Your Trips</h2>
        <Link to="/trip/new" className="bg-blue-600 hover:bg-blue-700 text-white rounded px-3 py-2 text-sm">Create Trip</Link>
      </div>
      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-24 rounded-lg bg-gray-100 dark:bg-gray-800 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="text-sm text-red-600">{error}</div>
      ) : trips.length === 0 ? (
        <div className="text-sm text-gray-600 dark:text-gray-400">No trips yet. Create your first one.</div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map(t => (
            <div key={t._id} className="rounded-lg border bg-white dark:bg-gray-800 p-4">
              <div className="font-medium">{t.title}</div>
              <div className="mt-2 text-sm flex items-center gap-3">
                <Link to={`/trip/${t._id}`} className="text-blue-700 hover:underline">Open</Link>
                <Link to={`/trip/${t._id}/edit`} className="text-blue-700 hover:underline">Edit</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}