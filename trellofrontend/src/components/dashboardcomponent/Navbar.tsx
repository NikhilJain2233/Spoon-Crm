import CIcon from "@coreui/icons-react";
import { cilBell, cilSearch } from "@coreui/icons";
import { getStoredUser } from "../../lib/auth";

const Navbar = () => {
  const user = getStoredUser();
  const initials =
    user?.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2) ?? "U";

  return (
    <header className="flex h-24 items-center justify-end gap-7 px-9">
      <label className="flex h-12 w-72 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-slate-400 shadow-inner shadow-white/5">
        <CIcon icon={cilSearch} className="h-5 w-5 text-slate-300" />
        <input className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500" placeholder="Search..." type="search" />
      </label>
      <button className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/5 hover:text-white" aria-label="Notifications">
        <CIcon icon={cilBell} className="h-5 w-5" />
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500 px-1 text-xs font-bold text-white">3</span>
      </button>
      <button className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-slate-100 to-slate-500 text-sm font-bold text-slate-950" aria-label="Open profile menu">
        {initials}
        <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#0b1017] bg-emerald-400" />
      </button>
    </header>
  );
};

export default Navbar;
