
import { useEffect, useState } from "react";

import {
  fetchSuppliers,
  createSupplier as createSupplierAPI,
  updateSupplier as updateSupplierAPI,
  deleteSupplier as deleteSupplierAPI
} from "../services/supplierService";

import {
  Search,
  Plus,
  Building2,
  Users,
  Clock,
  Star,
  X
} from "lucide-react";

// Sample data used only when the backend is unavailable
const initialSuppliers = [
  {
    id: 1,
    name: "Global Tech Supplies",
    contact: "Arun Kumar",
    email: "arun@globaltech.com",
    phone: "9876543210",
    category: "Electronics",
    address: "Chennai, Tamil Nadu",
    taxId: "",
    status: "Active",
    rating: 4.8
  },
  {
    id: 2,
    name: "Prime Industrial Solutions",
    contact: "Priya Sharma",
    email: "priya@primeindustrial.com",
    phone: "9876543211",
    category: "Industrial",
    address: "Coimbatore, Tamil Nadu",
    taxId: "",
    status: "Active",
    rating: 4.5
  },
  {
    id: 3,
    name: "Green Earth Packaging",
    contact: "Rahul Das",
    email: "rahul@greenearth.com",
    phone: "9876543212",
    category: "Packaging",
    address: "Bengaluru, Karnataka",
    taxId: "",
    status: "Pending",
    rating: 0
  },
  {
    id: 4,
    name: "Swift Logistics",
    contact: "Sneha Rao",
    email: "sneha@swiftlogistics.com",
    phone: "9876543213",
    category: "Logistics",
    address: "Hyderabad, Telangana",
    taxId: "",
    status: "Inactive",
    rating: 3.9
  }
];

const emptyForm = {
  businessName: "",
  contactName: "",
  email: "",
  phone: "",
  address: "",
  category: "",
  taxId: ""
};

// Convert backend supplier data into frontend format
const mapSupplier = (supplier) => ({
  id: supplier._id,
  name: supplier.businessName,
  contact: supplier.contactName,
  email: supplier.email,
  phone: supplier.phone,
  category: supplier.categories?.[0] || "",
  address: supplier.address || "",
  taxId: supplier.taxId || "",
  status:
    supplier.status.charAt(0).toUpperCase() +
    supplier.status.slice(1),
  rating: supplier.rating || 0
});

// Extract supplier data from an API response
const extractSupplier = (response) =>
  response?.supplier ||
  response?.data?.supplier ||
  response?.data ||
  response;

// Extract supplier list from an API response
const extractSupplierList = (response) => {
  const list =
    response?.suppliers ||
    response?.data?.suppliers ||
    response?.data;

  return Array.isArray(list) ? list : [];
};

function Suppliers() {
  const [suppliers, setSuppliers] = useState(initialSuppliers);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // True means we're displaying sample data, not database records.
  const [demoMode, setDemoMode] = useState(true);

  // Load suppliers from backend when the page opens
  useEffect(() => {
    const loadSuppliers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetchSuppliers();
        const supplierList = extractSupplierList(response);

        setSuppliers(supplierList.map(mapSupplier));
        setDemoMode(false);

      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to connect to the supplier API. Showing sample data."
        );

        setSuppliers(initialSuppliers);
        setDemoMode(true);

      } finally {
        setLoading(false);
      }
    };

    loadSuppliers();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Reset and close the form
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  // Open form for adding a supplier
  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Add a new supplier
  const handleSubmit = async (e) => {
    e.preventDefault();

    const supplierData = {
      ...formData,
      businessName: formData.businessName.trim(),
      contactName: formData.contactName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      category: formData.category.trim(),
      taxId: formData.taxId.trim()
    };

    try {
      setError("");
      setSuccess("");

      if (demoMode) {
        const newSupplier = {
          id: Date.now(),
          name: supplierData.businessName,
          contact: supplierData.contactName,
          email: supplierData.email,
          phone: supplierData.phone,
          category: supplierData.category,
          address: supplierData.address,
          taxId: supplierData.taxId,
          status: "Pending",
          rating: 0
        };

        setSuppliers((previous) => [
          newSupplier,
          ...previous
        ]);

        setSuccess("Sample supplier added successfully.");
      } else {
        const response = await createSupplierAPI(supplierData);
        const savedSupplier = mapSupplier(
          extractSupplier(response)
        );

        setSuppliers((previous) => [
          savedSupplier,
          ...previous
        ]);

        setSuccess("Supplier added successfully.");
      }

      closeForm();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add supplier."
      );
    }
  };

  // Open form with existing supplier details
  const handleEdit = (supplier) => {
    setEditingId(supplier.id);

    setFormData({
      businessName: supplier.name,
      contactName: supplier.contact,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address || "",
      category: supplier.category,
      taxId: supplier.taxId || ""
    });

    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Update an existing supplier
  const handleUpdate = async (e) => {
    e.preventDefault();

    const supplierData = {
      ...formData,
      businessName: formData.businessName.trim(),
      contactName: formData.contactName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      category: formData.category.trim(),
      taxId: formData.taxId.trim()
    };

    try {
      setError("");
      setSuccess("");

      if (demoMode) {
        setSuppliers((previous) =>
          previous.map((supplier) =>
            supplier.id === editingId
              ? {
                  ...supplier,
                  name: supplierData.businessName,
                  contact: supplierData.contactName,
                  email: supplierData.email,
                  phone: supplierData.phone,
                  address: supplierData.address,
                  category: supplierData.category,
                  taxId: supplierData.taxId
                }
              : supplier
          )
        );

        setSuccess("Sample supplier updated successfully.");
      } else {
        const response = await updateSupplierAPI(
          editingId,
          supplierData
        );

        const updatedSupplier = mapSupplier(
          extractSupplier(response)
        );

        setSuppliers((previous) =>
          previous.map((supplier) =>
            supplier.id === editingId
              ? updatedSupplier
              : supplier
          )
        );

        setSuccess("Supplier updated successfully.");
      }

      closeForm();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update supplier."
      );
    }
  };

  // Delete a supplier
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this supplier?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      if (!demoMode) {
        await deleteSupplierAPI(id);
      }

      setSuppliers((previous) =>
        previous.filter((supplier) => supplier.id !== id)
      );

      setSuccess(
        demoMode
          ? "Sample supplier deleted."
          : "Supplier deleted successfully."
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete supplier."
      );
    }
  };

  // Search and filter suppliers
  const filteredSuppliers = suppliers.filter((supplier) => {
    const matchesSearch =
      supplier.name.toLowerCase().includes(search.toLowerCase()) ||
      supplier.contact.toLowerCase().includes(search.toLowerCase()) ||
      supplier.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || supplier.status === status;

    return matchesSearch && matchesStatus;
  });

  const activeCount = suppliers.filter(
    (supplier) => supplier.status === "Active"
  ).length;

  const pendingCount = suppliers.filter(
    (supplier) => supplier.status === "Pending"
  ).length;

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Supplier Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage supplier relationships and performance.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Supplier
        </button>
      </div>

      {/* Loading indicator */}
      {loading && (
        <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
          Loading suppliers...
        </p>
      )}

      {/* Demo mode indicator */}
      {demoMode && !loading && (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
          Demo mode: displaying sample suppliers. Changes here are not saved to MongoDB.
        </p>
      )}

      {/* Error message */}
      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Success message */}
      {success && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {success}
        </p>
      )}

      {/* Overview cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Suppliers</p>
            <Building2 className="text-blue-600" />
          </div>

          <h2 className="mt-3 text-3xl font-bold">
            {suppliers.length}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Registered suppliers
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Active Suppliers</p>
            <Users className="text-green-600" />
          </div>

          <h2 className="mt-3 text-3xl font-bold">
            {activeCount}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Currently approved
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Pending Approval</p>
            <Clock className="text-orange-500" />
          </div>

          <h2 className="mt-3 text-3xl font-bold">
            {pendingCount}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            Awaiting review
          </p>
        </div>

      </div>

      {/* Search and filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
          <Search size={18} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search suppliers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-56 text-sm outline-none"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Inactive">Inactive</option>
          <option value="Blocked">Blocked</option>
        </select>

      </div>

      {/* Supplier table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">

        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">
            Registered Suppliers
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {filteredSuppliers.length} suppliers found
          </p>
        </div>

        <table className="w-full text-left text-sm">

          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-4">Supplier</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Rating</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredSuppliers.map((supplier) => (
              <tr
                key={supplier.id}
                className="border-t border-slate-100 hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-800">
                    {supplier.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {supplier.contact} · {supplier.email}
                  </p>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {supplier.category}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      supplier.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : supplier.status === "Pending"
                        ? "bg-orange-100 text-orange-700"
                        : supplier.status === "Blocked"
                        ? "bg-red-100 text-red-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {supplier.status}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span className="flex items-center gap-1 text-slate-700">
                    <Star
                      size={15}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    {supplier.rating || "Not rated"}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(supplier)}
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(supplier.id)}
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredSuppliers.length === 0 && (
              <tr>
                <td colSpan="5" className="p-8 text-center text-slate-500">
                  No suppliers found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* Add / Edit Supplier Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingId ? "Edit Supplier" : "Add New Supplier"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter the supplier's business information.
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

            <form
              onSubmit={editingId ? handleUpdate : handleSubmit}
              className="space-y-4"
            >

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Business Name *
                  </label>

                  <input
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="Company name"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Contact Person *
                  </label>

                  <input
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="supplier@example.com"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Phone *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit phone number"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="10-digit phone number"
                  />
                </div>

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
                    Tax ID
                  </label>

                  <input
                    name="taxId"
                    value={formData.taxId}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                    placeholder="GST / Tax identification"
                  />
                </div>

              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Business Address *
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  placeholder="Enter complete business address"
                />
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
                  {editingId ? "Update Supplier" : "Add Supplier"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Suppliers;
