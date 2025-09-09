import { useState } from "react";
import { api } from "../lib/api";

export default function CreateTrip() {
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!title.trim()) { setError("Title is required"); return; }
    try {
      const payload: any = { title: title.trim() };
      if (startDate) payload.startDate = startDate;
      if (endDate) payload.endDate = endDate;
      
      console.log("Creating trip with payload:", payload);
      const trip = await api("/trips", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      window.location.href = `/trip/${trip._id}`;
    } catch (e: any) {
      console.error("Trip creation error:", e);
      setError(e.message || "Failed to create trip");
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-3 max-w-md">
      <h2 className="text-2xl font-semibold">New Trip</h2>
      <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Trip title" value={title} onChange={e => setTitle(e.target.value)} />
      <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
      <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
      {error && <div className="text-sm text-red-600">{error}</div>}
      <button className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2 w-fit">Create</button>
    </form>
  );
}