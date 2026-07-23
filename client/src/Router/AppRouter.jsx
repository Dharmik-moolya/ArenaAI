import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard/Dashboard";
import Arena from "../pages/Arena/Arena";
import Doubts from "../pages/Doubts/Doubts";
import Leaderboard from "../pages/Leaderboard/Leaderboard";
import Profile from "../pages/Profile/Profile";
import Settings from "../pages/Settings/Settings";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import Landing from "../pages/Landing/Landing";
import ChangePassword from "../pages/ChangePassword/ChangePassword";

import CodingArena from "../pages/CodingArena/CodingArena";
import DebuggingArena from "../pages/DebuggingArena/DebuggingArena";
import SecurityArena from "../pages/SecurityArena/SecurityArena";

export default function AppRouter() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard Routes */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/arena" element={<Arena />} />

      {/* Doubt Desk Routes */}
      <Route path="/doubts" element={<Doubts />} />
      <Route path="/doubt-desk" element={<Doubts />} />

      <Route path="/leaderboard" element={<Leaderboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />

      <Route
        path="/change-password"
        element={<ChangePassword />}
      />

      {/* Arena Routes */}
      <Route
        path="/coding-arena"
        element={<CodingArena />}
      />

      <Route
        path="/debugging-arena"
        element={<DebuggingArena />}
      />

      <Route
        path="/security-arena"
        element={<SecurityArena />}
      />
    </Routes>
  );
}