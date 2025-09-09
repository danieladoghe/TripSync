import { useState } from "react";
import { api } from "../lib/api";
import { Link } from "react-router-dom";

export default function UserSearch() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const search = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const results = await api(`/profile/search?q=${encodeURIComponent(query)}&limit=20`);
      setUsers(results);
    } catch (e: any) {
      console.error("Search error:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-4">
      <h2 className="text-2xl font-semibold">Find Users</h2>
      
      <form onSubmit={search} className="flex gap-2">
        <input 
          className="flex-1 border rounded px-3 py-2 bg-white dark:bg-gray-900" 
          placeholder="Search by username or display name..." 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded px-4 py-2"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>
      
      {users.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-medium">Results</h3>
          {users.map(user => (
            <div key={user._id} className="flex items-center justify-between p-3 border rounded bg-white dark:bg-gray-800">
              <div className="flex items-center gap-3">
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt="" className="w-10 h-10 rounded-full" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                    <span className="text-gray-600 text-sm font-medium">
                      {user.displayName?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                )}
                <div>
                  <div className="font-medium">{user.displayName}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">@{user.handle}</div>
                  {user.bio && <div className="text-sm text-gray-500">{user.bio}</div>}
                </div>
              </div>
              <Link 
                to={`/u/${user.handle}`} 
                className="text-blue-600 hover:underline text-sm"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      )}
      
      {query && users.length === 0 && !loading && (
        <div className="text-center text-gray-500 py-8">
          No users found for "{query}"
        </div>
      )}
    </div>
  );
}
