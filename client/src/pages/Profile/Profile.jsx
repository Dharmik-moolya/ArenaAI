import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="p-8">

          <div className="rounded-3xl bg-[#0B1220] p-8">

            <h1 className="mb-8 text-4xl font-black text-white">
              Profile
            </h1>

            <div className="space-y-6">

              <div>
                <p className="text-slate-400">Username</p>
                <h2 className="text-2xl text-white">
                  {user?.username}
                </h2>
              </div>

              <div>
                <p className="text-slate-400">Email</p>
                <h2 className="text-2xl text-white">
                  {user?.email}
                </h2>
              </div>

              <div>
                <p className="text-slate-400">Level</p>
                <h2 className="text-2xl text-cyan-400">
                  {user?.level}
                </h2>
              </div>

              <div>
                <p className="text-slate-400">XP</p>
                <h2 className="text-2xl text-cyan-400">
                  {user?.xp}
                </h2>
              </div>

              <div>
                <p className="text-slate-400">Streak</p>
                <h2 className="text-2xl text-orange-400">
                  {user?.streak} 🔥
                </h2>
              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}