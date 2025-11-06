import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import Dashboard from "../pages/Dashboard";
import UsuariosPage from "../pages/UsuariosPage";
import PermissionsPage from "../pages/PermissionsPage";
import RolePermissionsPage from "../pages/RolePermissionsPage."; // ✅ Renombrado correctamente
import UserSessionsPage from "../components/UserSessionsPage"; // ✅ Ruta corregida
import UserProfileForm from "../components/UserProfileForm"; // ✅ Renombrado correctamente
import PrivateRoute from "./PrivateRoute";
import DefaultLayout from "../Layout/DefaultLayout";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rutas protegidas con layout */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <DefaultLayout />
          </PrivateRoute>
        }
      >
        {/* Página principal */}
        <Route index element={<Dashboard />} />

        {/* Módulos protegidos */}
        <Route path="usuarios" element={<UsuariosPage />} />
        <Route path="roles-permisos" element={<RolePermissionsPage />} />
        <Route path="permissions" element={<PermissionsPage />} />
        <Route path="sesiones" element={<UserSessionsPage />} /> {/* ✅ Nueva ruta */}
        <Route path="perfil" element={<UserProfileForm />} />

        {/* Redirección por defecto si no coincide ninguna ruta */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;

