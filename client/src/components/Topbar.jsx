import { Bell, Search, UserCircle } from "lucide-react";

function Topbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">

      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Procurement Workspace
        </h2>
        <p className="text-xs text-slate-500">
          Manage your procurement operations
        </p>
      </div>

      <div className="flex items-center gap-6">

        <div className="hidden items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 md:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-44 bg-transparent text-sm outline-none"
          />
        </div>

        <button className="relative text-slate-500 hover:text-blue-600">
          <Bell size={21} />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-slate-500" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold">Workspace User</p>
            <p className="text-xs text-slate-500">Procurement Manager</p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Topbar;