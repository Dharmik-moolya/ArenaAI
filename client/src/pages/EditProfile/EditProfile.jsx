import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function EditProfile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [username, setUsername] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleSave = () => {
    const updatedUser = {
      ...user,
      username,
      email,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    alert("Profile updated successfully!");

    navigate("/profile");
  };

  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="p-8">

          <div className="mx-auto max-w-2xl rounded-3xl bg-[#0B1220] p-8">

            <h1 className="mb-8 text-4xl font-black text-white">
              Edit Profile
            </h1>

            <div className="space-y-6">

              <div>
                <label className="mb-2 block text-slate-300">
                  Username
                </label>

                <input
                  type="text"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  className="w-full rounded-xl border border-cyan-500/20 bg-[#05070A] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-slate-300">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full rounded-xl border border-cyan-500/20 bg-[#05070A] px-4 py-3 text-white outline-none focus:border-cyan-400"
                />
              </div>

              <button
                onClick={handleSave}
                className="w-full rounded-xl bg-cyan-400 py-3 font-semibold text-black transition hover:bg-cyan-300"
              >
                Save Changes
              </button>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}