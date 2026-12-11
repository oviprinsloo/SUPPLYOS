import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Suppliers from "./pages/Suppliers";
import Procurement from "./pages/Procurement";

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <div className="ml-64 min-h-screen">
        <Topbar />

        <main className="p-8">
          <Routes>
  <Route path="/" element={<Dashboard />} />
  <Route path="/suppliers" element={<Suppliers />} />
  <Route path="/procurement" element={<Procurement />} />
</Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/*" element={<DashboardLayout />} />
    </Routes>
  );
}

export default App;