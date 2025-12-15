import { Routes, Route } from "react-router-dom";

import { MainLayout } from "../layouts/MainLayout";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />} />
    </Routes>
  );
}
