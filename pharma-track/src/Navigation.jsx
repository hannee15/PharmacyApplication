import { Link, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: "⬡" },
  { to: "/medicines", label: "Medicines", icon: "💊" },
  { to: "/inventory", label: "Inventory", icon: "📦" },
  { to: "/patients", label: "Patients", icon: "🧑‍⚕️" },
  { to: "/doctors", label: "Doctors", icon: "👨‍⚕️" },
  { to: "/pharmacists", label: "Pharmacists", icon: "🧪" },
  { to: "/suppliers", label: "Suppliers", icon: "🏭" },
  { to: "/categories", label: "Categories", icon: "🗂️" },
  { to: "/prescriptions", label: "Prescriptions", icon: "📋" },
  { to: "/sales", label: "Sales", icon: "🧾" },
];

export const Navigation = () => {
  const location = useLocation();

  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-slate-900 text-white flex flex-col z-50 shadow-2xl">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-lg">
            ✚
          </div>
          <div>
            <p className="font-bold text-base leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>PharmaTrack</p>
            <p className="text-xs text-slate-400">Database System</p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map(({ to, label, icon }) => {
          const isActive = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 px-6 py-3 mx-2 rounded-xl text-sm font-medium transition-all duration-150 mb-0.5
                ${isActive
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-900/40"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
            >
              <span className="text-base">{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-700">
        <p className="text-xs text-slate-500 text-center">PharmaTrack v1.0</p>
      </div>
    </aside>
  );
};
