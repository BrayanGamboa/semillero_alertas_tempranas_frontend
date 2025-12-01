import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute";

import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";

import HomePage from "../modules/home/HomePage";
import DashboardPage from "../modules/dashboard/DashboardPage";
import DispositivosPage from "../modules/dispositivos/DispositivosPage";

import { PrivateLayout } from "../layouts/PrivateLayout";

export const AppRouter = () => {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Privadas */}
      <Route
        path="/inicio"
        element={
          <ProtectedRoute>
            <PrivateLayout>
              <HomePage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute permission="view_dashboard">
            <PrivateLayout>
              <DashboardPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/dispositivos"
        element={
          <ProtectedRoute permission="view_devices">
            <PrivateLayout>
              <DispositivosPage />
            </PrivateLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
