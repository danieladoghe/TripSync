import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";

export default function Trip() {
  const { id } = useParams();
  const [trip, setTrip] = useState<any>();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [assigneeHandle, setAssigneeHandle] = useState("");

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api(`/trips/${id}`),
      api(`/tasks/by-trip/${id}`),
    ]).then(([t, ts]) => { setTrip(t); setTasks(ts); })
      .catch((e) => setError(e.message || "Failed to load"))
      .finally(() => setLoading(false));
  }, [id]);

  const createTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const task = await api("/tasks", {
      method: "POST",
      body: JSON.stringify({ tripId: id, title, assigneeHandle })
    });
    setTasks([task, ...tasks]);
    setTitle(""); setAssigneeHandle("");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{trip?.title || "Trip"}</h2>
      {loading && <div className="h-24 rounded bg-gray-100 dark:bg-gray-800 animate-pulse" />}
      {error && <div className="text-sm text-red-600">{error}</div>}
      <form onSubmit={createTask} className="grid gap-2 max-w-md">
        <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Task title" value={title} onChange={e => setTitle(e.target.value)} />
        <input className="border rounded px-3 py-2 bg-white dark:bg-gray-900" placeholder="Assignee @handle (optional)" value={assigneeHandle} onChange={e => setAssigneeHandle(e.target.value)} />
        <button className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2 w-fit">Add Task</button>
      </form>
      <ul className="space-y-2">
        {tasks.map(t => (
          <li key={t._id} className="rounded border bg-white dark:bg-gray-800 p-3">
            <div className="font-medium">{t.title}</div>
            {t.assigneeHandleSnapshot && (
              <div className="text-sm text-gray-600 dark:text-gray-400">@{t.assigneeHandleSnapshot}</div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}