
import Supplier from "../models/Supplier.js";
import mongoose from "mongoose";

// 1. Create a new supplier
export const createSupplier = async (req, res) => {
  try {
    const {
      businessName,
      contactName,
      email,
      phone,
      address,
      categories,
      taxId
    } = req.body;

    if (
      !businessName ||
      !contactName ||
      !email ||
      !phone ||
      !address
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required supplier details"
      });
    }

    const supplier = await Supplier.create({
      businessName,
      contactName,
      email,
      phone,
      address,
      categories: Array.isArray(categories)
  ? categories
  : categories
    ? [categories]
    : req.body.category
      ? [req.body.category]
      : [],
      taxId: taxId || "",
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Supplier created successfully",
      supplier
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 2. Get all suppliers
export const getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: suppliers.length,
      suppliers
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 3. Get one supplier
export const getSupplierById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid supplier ID"
      });
    }

    const supplier = await Supplier.findById(id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found"
      });
    }

    res.status(200).json({
      success: true,
      supplier
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 4. Update supplier
export const updateSupplier = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid supplier ID"
      });
    }

    const allowedFields = [
      "businessName",
      "contactName",
      "email",
      "phone",
      "address",
      "categories",
      "taxId",
      "status",
      "rating"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }
    if (req.body.category !== undefined) {
  updates.categories = [req.body.category];
}

    const supplier = await Supplier.findByIdAndUpdate(
      id,
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Supplier updated successfully",
      supplier
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 5. Delete supplier
export const deleteSupplier = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid supplier ID"
      });
    }

    const supplier = await Supplier.findByIdAndDelete(id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Supplier deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
