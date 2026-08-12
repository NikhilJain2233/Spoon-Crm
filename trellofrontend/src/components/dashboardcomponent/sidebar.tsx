import { NavLink, useNavigate } from "react-router-dom";
import CIcon from "@coreui/icons-react";
import {
  cilAccountLogout,
  cilCalendar,
  cilChart,
  cilFolder,
  cilHome,
  cilPeople,
  cilSettings,
  cilTask,
} from "@coreui/icons";
import { clearAuth, getStoredUser } from "../../lib/auth";

const navigationItems = [
  { label: "Dashboard", path: "/dashboard", icon: cilHome },
  { label: "Departments", path: "/departments", icon: cilPeople },
  { label: "Projects", path: "/projects", icon: cilFolder },
  { label: "Tasks", path: "/tasks", icon: cilTask },
  { label: "Members", path: "/members", icon: cilPeople },
  { label: "Reports", path: "/reports", icon: cilChart },
  { label: "Calendar", path: "/calendar", icon: cilCalendar },
  { label: "Settings", path: "/settings", icon: cilSettings },
];

const getInitials = (name?: string) =>
  name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2) ?? "U";

const Sidebar = () => {
  const navigate = useNavigate();
  const user = getStoredUser();

  const handleLogout = () => {
    clearAuth();
    navigate("/");
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-white/10 bg-[#090d14]/95 px-4 py-7 shadow-2xl shadow-black/30">
      <div className="px-4">
        <p className="text-3xl font-black tracking-normal text-white">SPOON</p>
        <p className="mt-1 text-sm font-semibold uppercase tracking-normal text-violet-400">CRM</p>
      </div>

      <nav className="mt-8 flex-1 space-y-2">
        {navigationItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              [
                "flex h-12 items-center gap-3 rounded-lg px-4 text-sm font-medium transition",
                isActive ? "bg-white/10 text-violet-300 shadow-lg shadow-violet-950/20" : "text-slate-300 hover:bg-white/5 hover:text-white",
              ].join(" ")
            }
          >
            <CIcon icon={item.icon} className="h-5 w-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="space-y-5">
        <div className="flex items-center gap-3 rounded-lg bg-white/10 p-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-slate-200 to-slate-500 text-sm font-bold text-slate-950">
            {getInitials(user?.name)}
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#171c26] bg-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{user?.name ?? "User"}</p>
            <p className="truncate text-xs text-slate-400">{user?.email ?? "Signed in"}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex h-11 w-full items-center gap-3 rounded-lg px-4 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white">
          <CIcon icon={cilAccountLogout} className="h-5 w-5" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
