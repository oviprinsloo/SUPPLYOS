import {
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowUpRight
} from "lucide-react";

const stats = [
  {
    title: "Total Procurement",
    value: "₹24.8L",
    change: "+12.5%",
    positive: true,
    icon: TrendingUp,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Active Orders",
    value: "128",
    change: "+8.2%",
    positive: true,
    icon: CheckCircle,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Pending Approvals",
    value: "16",
    change: "-4.3%",
    positive: false,
    icon: Clock,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Low Stock Items",
    value: "09",
    change: "+2 items",
    positive: false,
    icon: AlertTriangle,
    color: "bg-red-100 text-red-600"
  }
];

const orders = [
  {
    id: "PO-2026-001",
    supplier: "TechSource Industries",
    amount: "₹2,45,000",
    status: "Delivered"
  },
  {
    id: "PO-2026-002",
    supplier: "Global Components",
    amount: "₹1,80,000",
    status: "In Transit"
  },
  {
    id: "PO-2026-003",
    supplier: "Prime Materials",
    amount: "₹95,000",
    status: "Pending"
  },
  {
    id: "PO-2026-004",
    supplier: "Apex Solutions",
    amount: "₹3,20,000",
    status: "In Transit"
  }
];

function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your procurement operations.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
          Create Purchase Request
          <ArrowUpRight size={17} />
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.title}</p>

                <div className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>

              <div className="mt-3 flex items-center gap-2 text-xs">
                {stat.positive ? (
                  <TrendingUp size={15} className="text-green-600" />
                ) : (
                  <TrendingDown size={15} className="text-orange-600" />
                )}

                <span className="font-semibold text-slate-600">
                  {stat.change}
                </span>

                <span className="text-slate-400">
                  vs last month
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Procurement activity */}
      <div className="grid gap-6 xl:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">
                Procurement Activity
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Monthly procurement volume
              </p>
            </div>

            <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
              Last 6 months
            </span>
          </div>

          <div className="mt-8 flex h-52 items-end justify-around gap-4">
            {[
              { month: "Jul", height: "45%" },
              { month: "Aug", height: "65%" },
              { month: "Sep", height: "50%" },
              { month: "Oct", height: "85%" },
              { month: "Nov", height: "70%" },
              { month: "Dec", height: "95%" }
            ].map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div
                  className="w-full max-w-12 rounded-t-md bg-blue-500 transition hover:bg-blue-700"
                  style={{ height: item.height }}
                ></div>

                <span className="text-xs text-slate-500">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick insights */}
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="font-semibold text-slate-900">
            Procurement Insights
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Important operational alerts
          </p>

          <div className="mt-6 space-y-5">

            <div className="flex gap-3">
              <div className="h-fit rounded-lg bg-orange-100 p-2 text-orange-600">
                <Clock size={18} />
              </div>

              <div>
                <p className="text-sm font-semibold">16 approvals pending</p>
                <p className="mt-1 text-xs text-slate-500">
                  Requests waiting for manager review.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-fit rounded-lg bg-red-100 p-2 text-red-600">
                <AlertTriangle size={18} />
              </div>

              <div>
                <p className="text-sm font-semibold">9 inventory alerts</p>
                <p className="mt-1 text-xs text-slate-500">
                  Items have reached their reorder levels.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-fit rounded-lg bg-green-100 p-2 text-green-600">
                <CheckCircle size={18} />
              </div>

              <div>
                <p className="text-sm font-semibold">Orders progressing</p>
                <p className="mt-1 text-xs text-slate-500">
                  Current delivery operations are being tracked.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Recent purchase orders */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        <div className="flex items-center justify-between border-b border-slate-200 p-6">
          <div>
            <h3 className="font-semibold text-slate-900">
              Recent Purchase Orders
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Latest procurement transactions
            </p>
          </div>

          <button className="text-sm font-semibold text-blue-600 hover:text-blue-800">
            View all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Supplier</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-slate-100">
                  <td className="px-6 py-4 font-medium text-slate-700">
                    {order.id}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {order.supplier}
                  </td>

                  <td className="px-6 py-4 font-medium text-slate-700">
                    {order.amount}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "In Transit"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;