import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";

export default function Profile() {
  const { handle } = useParams();
  const [profile, setProfile] = useState<any>();
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api(`/profile/${handle}`)
      .then(setProfile)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [handle]);

  const toggleFollow = async () => {
    if (!profile) return;
    try {
      await api(`/profile/${handle}/follow`, { method: "POST" });
      setFollowing(!following);
    } catch (e: any) {
      console.error("Follow error:", e);
    }
  };

  if (loading) return <div className="p-6">Loading…</div>;
  if (!profile) return <div className="p-6 text-red-600">User not found</div>;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-start gap-4">
        {profile.avatarUrl ? (
          <img src={profile.avatarUrl} alt="" className="w-20 h-20 rounded-full" />
        ) : (
          <div className="w-20 h-20 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-gray-600 text-2xl font-medium">
              {profile.displayName?.charAt(0)?.toUpperCase()}
            </span>
          </div>
        )}
        
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">{profile.displayName}</h1>
          <p className="text-gray-600 dark:text-gray-400">@{profile.handle}</p>
          {profile.bio && <p className="mt-2">{profile.bio}</p>}
          
          <div className="flex gap-4 mt-3 text-sm text-gray-600 dark:text-gray-400">
            <span>{profile.followerCount || 0} followers</span>
            <span>{profile.followingCount || 0} following</span>
          </div>
          
          {profile.location && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">📍 {profile.location}</p>
          )}
          {profile.website && (
            <a 
              href={profile.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline mt-1 block"
            >
              🌐 {profile.website}
            </a>
          )}
        </div>
        
        <button 
          onClick={toggleFollow}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2 text-sm"
        >
          {following ? "Following" : "Follow"}
        </button>
      </div>
    </div>
  );
}