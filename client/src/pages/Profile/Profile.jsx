import { useEffect, useState, useCallback } from "react";
import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = localStorage.getItem("userId");

  const fetchProfile = useCallback(async () => {
    try {
      setError("");

      if (!userId) {
        setProfile(null);
        setLoading(false);
        setError("User ID not found. Please log in again.");
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/profile/${userId}`
      );

      const data = await response.json();

      if (data.success) {
        setProfile(data.profile || null);
      } else {
        setProfile(null);
        setError(data.message || "Failed to load profile.");
      }

      setLoading(false);
    } catch (err) {
      console.log(err);
      setProfile(null);
      setError("Failed to load profile.");
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchProfile();

    const handleRefresh = () => {
      fetchProfile();
    };

    window.addEventListener("focus", handleRefresh);
    window.addEventListener("arena-data-updated", handleRefresh);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchProfile();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("focus", handleRefresh);
      window.removeEventListener("arena-data-updated", handleRefresh);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [fetchProfile]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05070A] text-2xl text-white">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#05070A]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavbar />

        <main className="flex-1 p-8">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-5xl font-black text-white">
              Profile
            </h1>

            <button
              onClick={fetchProfile}
              className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-black hover:bg-cyan-400"
            >
              Refresh
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
              {error}
            </div>
          )}

          <div className="mt-8 grid gap-6 md:grid-cols-4">
            <StatCard
              title="Username"
              value={profile?.username}
              color="text-white"
            />

            <StatCard
              title="Level"
              value={profile?.level}
              color="text-green-400"
            />

            <StatCard
              title="XP"
              value={profile?.xp}
              color="text-yellow-400"
            />

            <StatCard
              title="Rating"
              value={profile?.rating}
              color="text-purple-400"
            />
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <StatCard
              title="Coding Solved"
              value={profile?.codingSolved}
              color="text-blue-400"
            />

            <StatCard
              title="Debugging Solved"
              value={profile?.debuggingSolved}
              color="text-orange-400"
            />

            <StatCard
              title="Security Solved"
              value={profile?.securitySolved}
              color="text-red-400"
            />
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-4">
            <StatCard
              title="Accuracy"
              value={`${profile?.accuracy ?? 0}%`}
              color="text-green-400"
            />

            <StatCard
              title="Current Streak"
              value={`🔥 ${profile?.currentStreak ?? 0}`}
              color="text-orange-400"
            />

            <StatCard
              title="Best Streak"
              value={`🔥 ${profile?.maxStreak ?? 0}`}
              color="text-pink-400"
            />

            <StatCard
              title="Hints Used"
              value={profile?.hintsUsed ?? 0}
              color="text-yellow-400"
            />
          </div>
        </main>
      </div>
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div className="rounded-3xl bg-[#0B1220] p-6">
      <p className="text-slate-400">{title}</p>

      <h2 className={`text-3xl font-bold ${color}`}>
        {value ?? 0}
      </h2>
    </div>
  );
}