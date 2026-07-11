import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        "http://localhost:5000/api/users/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Password updated successfully ✅");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (error) {
      alert("Server error");
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#05070A]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavbar />

        <main className="flex justify-center p-10">
          <div className="w-full max-w-3xl rounded-3xl bg-[#0B1220] p-10">

            <h1 className="mb-10 text-5xl font-black text-white">
              Change Password
            </h1>

            <form
              onSubmit={handleChangePassword}
              className="space-y-6"
            >

              <div className="relative">
                <input
                  type={showCurrent ? "text" : "password"}
                  placeholder="Current Password"
                  value={currentPassword}
                  onChange={(e) =>
                    setCurrentPassword(e.target.value)
                  }
                  className="w-full rounded-xl border border-cyan-500/20 bg-[#05070A] p-5 text-white outline-none focus:border-cyan-400"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowCurrent(!showCurrent)
                  }
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showCurrent ? (
                    <EyeOff size={22} />
                  ) : (
                    <Eye size={22} />
                  )}
                </button>
              </div>

              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(e.target.value)
                  }
                  className="w-full rounded-xl border border-cyan-500/20 bg-[#05070A] p-5 text-white outline-none focus:border-cyan-400"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowNew(!showNew)
                  }
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showNew ? (
                    <EyeOff size={22} />
                  ) : (
                    <Eye size={22} />
                  )}
                </button>
              </div>

              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  className="w-full rounded-xl border border-cyan-500/20 bg-[#05070A] p-5 text-white outline-none focus:border-cyan-400"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirm(!showConfirm)
                  }
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showConfirm ? (
                    <EyeOff size={22} />
                  ) : (
                    <Eye size={22} />
                  )}
                </button>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-cyan-400 py-4 text-lg font-bold text-black transition hover:bg-cyan-300"
              >
                Update Password
              </button>

            </form>

          </div>
        </main>
      </div>
    </div>
  );
}