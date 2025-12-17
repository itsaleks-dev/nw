import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";

function HomePage() {
  return <h1>Hello</h1>;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  );
}
