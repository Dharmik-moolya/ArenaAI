import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Settings() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="p-8">

          <div className="rounded-3xl bg-[#0B1220] p-8">

            <h1 className="mb-8 text-4xl font-black text-white">
              Settings
            </h1>

            <div className="space-y-6">

              <button
                onClick={() => navigate("/change-password")}
                className="w-full rounded-xl bg-cyan-400 py-3 font-semibold text-black transition hover:bg-cyan-300"
              >
                Change Password
              </button>

              <button
                onClick={() => navigate("/edit-profile")}
                className="w-full rounded-xl bg-cyan-400 py-3 font-semibold text-black transition hover:bg-cyan-300"
              >
                Edit Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full rounded-xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-400"
              >
                Logout
              </button>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}