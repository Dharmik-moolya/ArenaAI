import { useEffect, useState } from "react";
import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Profile() {
  const [profile, setProfile] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const userId =
    localStorage.getItem("userId");

  const fetchProfile = async () => {
    try {
      if (!userId) {
        setLoading(false);
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/profile/${userId}`
      );

      const data =
        await response.json();

      if (data.success) {
        setProfile(data.profile);
      }

      setLoading(false);

    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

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

          <h1 className="mb-8 text-5xl font-black text-white">
            Profile
          </h1>

          <div className="grid gap-6 md:grid-cols-4">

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
              value={
                profile?.debuggingSolved
              }
              color="text-orange-400"
            />

            <StatCard
              title="Security Solved"
              value={
                profile?.securitySolved
              }
              color="text-red-400"
            />

          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-4">

            <StatCard
              title="Accuracy"
              value={`${profile?.accuracy}%`}
              color="text-green-400"
            />

            <StatCard
              title="Current Streak"
              value={`🔥 ${profile?.currentStreak}`}
              color="text-orange-400"
            />

            <StatCard
              title="Best Streak"
              value={`🔥 ${profile?.bestStreak}`}
              color="text-pink-400"
            />

            <StatCard
              title="Hints Used"
              value={profile?.hintsUsed}
              color="text-yellow-400"
            />

          </div>

        </main>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div className="rounded-3xl bg-[#0B1220] p-6">
      <p className="text-slate-400">
        {title}
      </p>

      <h2
        className={`text-3xl font-bold ${color}`}
      >
        {value ?? 0}
      </h2>
    </div>
  );
}