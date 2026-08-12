import { Outlet } from "react-router-dom";
import Navbar from "../components/dashboardcomponent/Navbar";
import Sidebar from "../components/dashboardcomponent/sidebar";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-[#0b1017] text-white">
      <Sidebar />
      <div className="ml-64 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 px-9 pb-8 pt-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
