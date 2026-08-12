import { Route, Routes } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/dashboard/dashboard";
import Departments from "../pages/Departments";
import Employees from "../pages/Employees";
import Login from "../pages/Login";
import Projects from "../pages/Projects";
import Signup from "../pages/Signup";
import Tasks from "../pages/Tasks";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/members" element={<Employees />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/board" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
