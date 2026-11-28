import logo from "../assets/images/logo.png";

import {
  LayoutDashboard,
  BarChart3,
  ListTodo,
  Users,
  CalendarDays,
  LogOut,
  X,
  Clock,
  User,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { getAvatarUrl } from "../utils/helpers";

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const handleLogout = async () => {
    try {
      await useAuthStore.getState().logout();
      navigate("/login", { replace: true });
      window.location.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const menus = [
    { name: "Dashboard",   path: "/dashboard",   icon: <LayoutDashboard size={22} /> },
    { name: "Reports",     path: "/reports",     icon: <BarChart3 size={22} /> },
    { name: "Tasks",       path: "/tasks",       icon: <ListTodo size={22} /> },  // ✅ employee tasks only
    { name: "Attendance",  path: "/attendance",  icon: <Clock size={22} /> },
    { name: "WorkTracker", path: "/worktracker", icon: <Users size={22} /> },
    { name: "Leave",       path: "/leave",       icon: <CalendarDays size={22} /> },
    { name: "Profile",     path: "/profile",     icon: <User size={22} /> },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* DESKTOP PLACEHOLDER SPACER (keeps adjacent content aligned while sidebar is fixed) */}
      <div className="hidden md:block w-72 flex-shrink-0" aria-hidden="true" />

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-screen w-72 flex-shrink-0 flex-col
          border-r border-seashore-100 bg-white shadow-sm
          px-4 py-4
          overflow-y-auto
          transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex items-center justify-between pb-2 md:hidden">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Navigation</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 rounded-xl bg-seashore-50 hover:bg-seashore-100 active:scale-95 text-[#1A459D] transition-all"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-5 pb-4 pt-2 border-b border-seashore-100 flex justify-center">
          <img src={logo} alt="Seashore Logo" style={{
            width: "185px", height: "auto",
            objectFit: "contain",
          }} />
        </div>

        <nav className="mt-2 flex flex-1 flex-col gap-3 rounded-2xl bg-seashore-50 border border-seashore-100 p-2.5">
          {menus.map((menu, i) => {
            const active = location.pathname === menu.path;
            return (
              <Link
                key={i}
                to={menu.path}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center gap-4 rounded-2xl px-4 py-4
                  text-[15px] font-semibold transition-all duration-300
                  ${active
                    ? "bg-gradient-to-r from-[#1A459D] to-[#2F61C8] text-white shadow-lg font-bold"
                    : "bg-white text-slate-700 shadow-sm hover:bg-seashore-100/70 hover:text-[#1A459D]"
                  }
                `}
              >
                {menu.icon}
                <span>{menu.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-seashore-100 pt-3 flex flex-col gap-2">
          {/* USER PROFILE PILL */}
          <Link
            to="/profile"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 rounded-2xl bg-seashore-50/70 p-3 hover:bg-seashore-50 transition-all border border-seashore-100 text-slate-900 group"
            title="View Profile"
          >
            {getAvatarUrl(user?.avatarUrl) ? (
              <img
                src={getAvatarUrl(user.avatarUrl)}
                alt={user?.name || "Avatar"}
                onError={(e) => { e.currentTarget.style.display = "none"; }}
                className="h-10 w-10 rounded-xl object-cover border border-seashore-200 shadow-sm"
              />
            ) : null}
            {!getAvatarUrl(user?.avatarUrl) && (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#1A459D] to-[#2F61C8] text-xs font-bold text-white shadow-sm">
                {user?.name ? user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() : "U"}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold leading-tight text-slate-900 group-hover:text-[#1A459D] transition-colors">
                {user?.name || "Employee"}
              </p>
              <p className="truncate text-xs text-slate-500 capitalize mt-0.5">
                {user?.designation || user?.department || user?.role || "Staff"}
              </p>
            </div>
          </Link>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-4 rounded-2xl bg-red-600 px-4 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-red-500 cursor-pointer"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}