import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  FileText,
  BarChart3,
  Settings,
  Boxes
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Procurement", path: "/procurement", icon: ShoppingCart },
  { name: "Purchase Orders", path: "/orders", icon: FileText },
  { name: "Suppliers", path: "/suppliers", icon: Users },
  { name: "Inventory", path: "/inventory", icon: Boxes },
  { name: "Products", path: "/products", icon: Package },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "Settings", path: "/settings", icon: Settings }
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-slate-950 text-white">

      <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">
        <div className="rounded-xl bg-blue-600 p-2">
          <Boxes size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-wide">SUPPLYOS</h1>
          <p className="text-xs text-slate-400">Procurement Intelligence</p>
        </div>
      </div>

      <div className="px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-slate-800 p-5">
        <p className="text-sm font-semibold">SUPPLYOS Workspace</p>
        <p className="mt-1 text-xs text-slate-500">Enterprise Edition</p>
      </div>

    </aside>
  );
}

export default Sidebar;