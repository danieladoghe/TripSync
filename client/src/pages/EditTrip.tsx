import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";

export default function EditTrip() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api(`/trips/${id}`).then(t => {
      setTitle(t.title || "");
      setStartDate(t.startDate ? String(t.startDate).slice(0,10) : "");
      setEndDate(t.endDate ? String(t.endDate).slice(0,10) : "");
    }).catch(() => {});
  }, [id]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    const t = await api(`/trips/${id}`, { method: "PATCH", body: JSON.stringify({ title, startDate, endDate }) });
    setMessage("Saved");
    setTitle(t.title || title);
  };

  return (
    <form onSubmit={save} className="grid gap-3 max-w-md">
      <h2 className="text-2xl font-semibold">Edit Trip</h2>
      <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Trip title" value={title} onChange={e => setTitle(e.target.value)} />
      <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
      <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
      <div className="flex items-center gap-2">
        <button className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2 w-fit">Save</button>
        {message && <span className="text-sm text-gray-600 dark:text-gray-400">{message}</span>}
      </div>
    </form>
  );
}


