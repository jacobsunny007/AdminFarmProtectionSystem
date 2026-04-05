import { NavLink } from "react-router-dom";
import {
  Squares2X2Icon,
  CpuChipIcon,
  BugAntIcon,
  UserGroupIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950/80 backdrop-blur-xl border-r border-slate-800 p-6">
        <h1 className="text-xl font-semibold text-white tracking-tight mb-10">
          Farm Protection
          <span className="block text-xs text-slate-400 font-normal">
            Admin Console
          </span>
        </h1>

        <nav className="space-y-2">
          <SidebarLink
            to="/dashboard"
            icon={Squares2X2Icon}
            label="Dashboard"
            end
          />

          <SidebarLink
            to="/devices"
            icon={CpuChipIcon}
            label="View Devices"
            end
          />

          <SidebarLink
            to="/devices/register"
            icon={CpuChipIcon}
            label="Register Device"
          />

          <SidebarLink
            to="/officers"
            icon={UserGroupIcon}
            label="Forest Officers"
          />



          <SidebarLink
            to="/logs"
            icon={BugAntIcon}
            label="Logs & Errors"
          />
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-slate-800 bg-slate-950/40 backdrop-blur">
          <span className="text-sm text-slate-400">
            System Status:
            <span className="ml-2 text-emerald-400 font-medium">
              Online
            </span>
          </span>

          {/* Admin Icon */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <UserCircleIcon className="h-9 w-9 text-slate-400 group-hover:text-white transition" />
            <span className="text-sm text-slate-300 group-hover:text-white transition">
              Admin
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-8 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
};

const SidebarLink = ({ to, icon: Icon, label, end = false }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all
      ${
        isActive
          ? "bg-slate-800 text-white shadow"
          : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
      }`
    }
  >
    <Icon className="h-5 w-5" />
    {label}
  </NavLink>
);

export default AdminLayout;
