import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../components/Layout/MainLayout";
import AuthLayout from "../components/Layout/AuthLayout";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route
            path="/"
            element={
              <div
                style={{
                  minHeight: "100vh",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "40px",
                  fontWeight: "bold",
                }}
              >
                Arena AI 🚀
              </div>
            }
          />
        </Route>

        <Route element={<MainLayout />}>
          <Route
            path="/dashboard"
            element={<h1 style={{ padding: 40 }}>Dashboard</h1>}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}