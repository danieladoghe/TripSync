import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Account() {
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [website, setWebsite] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api("/profile/me").then((me) => {
      setDisplayName(me.displayName || "");
      setAvatarUrl(me.avatarUrl || "");
      setBio(me.bio || "");
      setLocation(me.location || "");
      setWebsite(me.website || "");
      setIsPublic(me.isPublic !== false);
    }).catch(() => {});
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    try {
      await api("/profile/me", { 
        method: "PATCH", 
        body: JSON.stringify({ displayName, avatarUrl, bio, location, website, isPublic }) 
      });
      setMessage("Profile updated successfully");
    } catch (e: any) {
      setMessage(e.message || "Failed to save");
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-semibold">Account Settings</h2>
      
      <form onSubmit={save} className="grid gap-4">
        <div className="grid gap-2">
          <label className="text-sm font-medium">Display Name</label>
          <input 
            className="border rounded px-3 py-2 bg-white dark:bg-gray-900" 
            placeholder="Your display name" 
            value={displayName} 
            onChange={e => setDisplayName(e.target.value)} 
          />
        </div>
        
        <div className="grid gap-2">
          <label className="text-sm font-medium">Avatar URL</label>
          <input 
            className="border rounded px-3 py-2 bg-white dark:bg-gray-900" 
            placeholder="https://example.com/avatar.jpg" 
            value={avatarUrl} 
            onChange={e => setAvatarUrl(e.target.value)} 
          />
        </div>
        
        <div className="grid gap-2">
          <label className="text-sm font-medium">Bio</label>
          <textarea 
            className="border rounded px-3 py-2 bg-white dark:bg-gray-900 h-20" 
            placeholder="Tell us about yourself..." 
            value={bio} 
            onChange={e => setBio(e.target.value)} 
          />
        </div>
        
        <div className="grid gap-2">
          <label className="text-sm font-medium">Location</label>
          <input 
            className="border rounded px-3 py-2 bg-white dark:bg-gray-900" 
            placeholder="City, Country" 
            value={location} 
            onChange={e => setLocation(e.target.value)} 
          />
        </div>
        
        <div className="grid gap-2">
          <label className="text-sm font-medium">Website</label>
          <input 
            className="border rounded px-3 py-2 bg-white dark:bg-gray-900" 
            placeholder="https://yourwebsite.com" 
            value={website} 
            onChange={e => setWebsite(e.target.value)} 
          />
        </div>
        
        <div className="flex items-center gap-2">
          <input 
            type="checkbox" 
            id="isPublic" 
            checked={isPublic} 
            onChange={e => setIsPublic(e.target.checked)}
            className="rounded"
          />
          <label htmlFor="isPublic" className="text-sm">Make profile public (searchable)</label>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2">Save Changes</button>
          {message && <span className="text-sm text-gray-600 dark:text-gray-400">{message}</span>}
        </div>
      </form>
    </div>
  );
}


