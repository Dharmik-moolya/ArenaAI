import { Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing/Landing";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";

import Dashboard from "../pages/Dashboard/Dashboard";

import Arena from "../pages/Arena/Arena";
import CodingArena from "../pages/CodingArena/CodingArena";
import DebuggingArena from "../pages/DebuggingArena/DebuggingArena";
import SecurityArena from "../pages/SecurityArena/SecurityArena";

import Profile from "../pages/Profile/Profile";
import Settings from "../pages/Settings/Settings";

import EditProfile from "../pages/EditProfile/EditProfile";
import ChangePassword from "../pages/ChangePassword/ChangePassword";

import Leaderboard from "../pages/Leaderboard/Leaderboard";
import Doubts from "../pages/Doubts/Doubts";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRouter() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/arena"
        element={
          <ProtectedRoute>
            <Arena />
          </ProtectedRoute>
        }
      />

      <Route
        path="/arena/coding"
        element={
          <ProtectedRoute>
            <CodingArena />
          </ProtectedRoute>
        }
      />

      <Route
        path="/arena/debugging"
        element={
          <ProtectedRoute>
            <DebuggingArena />
          </ProtectedRoute>
        }
      />

      <Route
        path="/arena/security"
        element={
          <ProtectedRoute>
            <SecurityArena />
          </ProtectedRoute>
        }
      />

      <Route
        path="/leaderboard"
        element={
          <ProtectedRoute>
            <Leaderboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doubt-desk"
        element={
          <ProtectedRoute>
            <Doubts />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-profile"
        element={
          <ProtectedRoute>
            <EditProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/change-password"
        element={
          <ProtectedRoute>
            <ChangePassword />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}