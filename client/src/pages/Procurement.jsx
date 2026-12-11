
import { useState } from "react";

import {
  Plus,
  Search,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  X
} from "lucide-react";

// Temporary demonstration data
const initialRequests = [
  {
    id: "PR-1001",
    title: "Business Laptops",
    category: "Electronics",
    quantity: 25,
    unit: "Units",
    budget: 1250000,
    priority: "High",
    status: "Pending Approval",
    requiredBy: "2026-12-20"
  },
  {
    id: "PR-1002",
    title: "Office Furniture",
    category: "Furniture",
    quantity: 40,
    unit: "Units",
    budget: 450000,
    priority: "Medium",
    status: "Approved",
    requiredBy: "2026-12-25"
  },
  {
    id: "PR-1003",
    title: "Packaging Materials",
    category: "Packaging",
    quantity: 500,
    unit: "Boxes",
    budget: 75000,
    priority: "Low",
    status: "Draft",
    requiredBy: "2027-01-05"
  },
  {
    id: "PR-1004",
    title: "Network Equipment",
    category: "IT Infrastructure",
    quantity: 10,
    unit: "Units",
    budget: 300000,
    priority: "Urgent",
    status: "Rejected",
    requiredBy: "2026-12-15"
  }
];

const emptyForm = {
  title: "",
  description: "",
  category: "",
  quantity: "",
  unit: "Units",
  estimatedBudget: "",
  priority: "medium",
  requiredBy: ""
};

function Procurement() {
  const [requests, setRequests] = useState(initialRequests);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  const [success, setSuccess] = useState("");

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Close and reset form
  const closeForm = () => {
    setShowForm(false);
    setFormData(emptyForm);
  };

  // Create procurement request
  const handleSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      id: `PR-${Date.now()}`,
      title: formData.title.trim(),
      category: formData.category.trim(),
      quantity: Number(formData.quantity),
      unit: formData.unit,
      budget: Number(formData.estimatedBudget),
      priority:
        formData.priority.charAt(0).toUpperCase() +
        formData.priority.slice(1),
      status: "Draft",
      requiredBy: formData.requiredBy
    };

    setRequests((previous) => [
      newRequest,
      ...previous
    ]);

    setSuccess("Procurement request created successfully!");

    closeForm();
  };

  // Search and filter
  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(search.toLowerCase()) ||
      request.id.toLowerCase().includes(search.toLowerCase()) ||
      request.category.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      request.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" ||
      request.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Dashboard statistics
  const totalRequests = requests.length;

  const pendingRequests = requests.filter(
    (request) => request.status === "Pending Approval"
  ).length;

  const approvedRequests = requests.filter(
    (request) => request.status === "Approved"
  ).length;

  const draftRequests = requests.filter(
    (request) => request.status === "Draft"
  ).length;

  // Format budget
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Procurement Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create, monitor and manage procurement requests.
          </p>
        </div>

        <button
          onClick={() => {
            setSuccess("");
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Request
        </button>
      </div>

      {/* Success message */}
      {success && (
        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Requests</p>
            <ClipboardList className="text-blue-600" />
          </div>

          <h2 className="mt-3 text-3xl font-bold">
            {totalRequests}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            All procurement requests
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Pending Approval</p>
            <Clock className="text-orange-500" />
          </div>

          <h2 className="mt-3 text-3xl font-bold">
            {pendingRequests}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Awaiting manager approval
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Approved</p>
            <CheckCircle className="text-green-600" />
          </div>

          <h2 className="mt-3 text-3xl font-bold">
            {approvedRequests}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Approved requests
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Drafts</p>
            <AlertCircle className="text-slate-500" />
          </div>

          <h2 className="mt-3 text-3xl font-bold">
            {draftRequests}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Not yet submitted
          </p>
        </div>

      </div>

      {/* Search and filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search requests..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-56 text-sm outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-3">

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Draft">Draft</option>
            <option value="Pending Approval">Pending Approval</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none"
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>

        </div>
      </div>

      {/* Requests table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">

        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">
            Procurement Requests
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {filteredRequests.length} requests found
          </p>
        </div>

        <table className="w-full text-left text-sm">

          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-4">Request</th>
              <th className="px-5 py-4">Quantity</th>
              <th className="px-5 py-4">Budget</th>
              <th className="px-5 py-4">Priority</th>
              <th className="px-5 py-4">Required By</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.map((request) => (
              <tr
                key={request.id}
                className="border-t border-slate-100 hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-800">
                    {request.title}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {request.id} · {request.category}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {request.quantity} {request.unit}
                </td>

                <td className="px-5 py-4 font-medium text-slate-700">
                  {formatCurrency(request.budget)}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      request.priority === "Urgent"
                        ? "bg-red-100 text-red-700"
                        : request.priority === "High"
                        ? "bg-orange-100 text-orange-700"
                        : request.priority === "Medium"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {request.priority}
                  </span>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {new Date(request.requiredBy).toLocaleDateString("en-IN")}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      request.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : request.status === "Pending Approval"
                        ? "bg-orange-100 text-orange-700"
                        : request.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {request.status}
                  </span>
                </td>
              </tr>
            ))}

            {filteredRequests.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-slate-500">
                  No procurement requests found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* Create Request Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Create Procurement Request
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter the details of the materials or services required.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Request Title *
                </label>

                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  maxLength={120}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  placeholder="e.g. Business Laptops"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Description *
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  maxLength={2000}
                  rows="3"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  placeholder="Describe the required specifications..."
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Category *
                  </label>

                  <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="e.g. Electronics"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Quantity *
                  </label>

                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="1"
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="Enter quantity"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Unit *
                  </label>

                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  >
                    <option>Units</option>
                    <option>Pieces</option>
                    <option>Boxes</option>
                    <option>Kilograms</option>
                    <option>Litres</option>
                    <option>Sets</option>
                    <option>Packages</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Estimated Budget (₹) *
                  </label>

                  <input
                    type="number"
                    name="estimatedBudget"
                    value={formData.estimatedBudget}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="Enter budget"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Priority *
                  </label>

                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Required By *
                  </label>

                  <input
                    type="date"
                    name="requiredBy"
                    value={formData.requiredBy}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              <div className="flex justify-end gap-3 pt-4">

                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Create Request
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Procurement;
