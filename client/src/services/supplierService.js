
import api from "./api";

// Get all suppliers
export const fetchSuppliers = async () => {
  const response = await api.get("/suppliers");
  return response.data;
};

// Create a supplier
export const createSupplier = async (supplierData) => {
  const response = await api.post("/suppliers", {
    businessName: supplierData.businessName,
    contactName: supplierData.contactName,
    email: supplierData.email,
    phone: supplierData.phone,
    address: supplierData.address,
    categories: [supplierData.category],
    taxId: supplierData.taxId
  });

  return response.data;
};

// Update a supplier
export const updateSupplier = async (id, supplierData) => {
  const response = await api.put(`/suppliers/${id}`, {
    businessName: supplierData.businessName,
    contactName: supplierData.contactName,
    email: supplierData.email,
    phone: supplierData.phone,
    address: supplierData.address,
    categories: [supplierData.category],
    taxId: supplierData.taxId
  });

  return response.data;
};

// Delete a supplier
export const deleteSupplier = async (id) => {
  const response = await api.delete(`/suppliers/${id}`);
  return response.data;
};
