
import mongoose from "mongoose";
import ProcurementRequest from "../models/ProcurementRequest.js";

// CREATE PROCUREMENT REQUEST
export const createRequest = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      quantity,
      unit,
      estimatedBudget,
      priority,
      requiredBy
    } = req.body;

    // Check required fields
    if (
      !title ||
      !description ||
      !category ||
      !quantity ||
      !unit ||
      estimatedBudget === undefined ||
      !requiredBy
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields."
      });
    }

    // Create request
    const request = await ProcurementRequest.create({
      requestNumber: `PR-${Date.now()}`,
      title,
      description,
      category,
      quantity,
      unit,
      estimatedBudget,
      priority: priority || "medium",
      requiredBy,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Procurement request created successfully.",
      request
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL PROCUREMENT REQUESTS
export const getRequests = async (req, res) => {
  try {
    const requests = await ProcurementRequest.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SINGLE PROCUREMENT REQUEST
export const getRequestById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID."
      });
    }

    const request = await ProcurementRequest.findById(id)
      .populate("createdBy", "name email");

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Procurement request not found."
      });
    }

    res.status(200).json({
      success: true,
      request
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE PROCUREMENT REQUEST
export const updateRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID."
      });
    }

    const request = await ProcurementRequest.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Procurement request not found."
      });
    }

    // Only draft or rejected requests can be edited
    if (!["draft", "rejected"].includes(request.status)) {
      return res.status(400).json({
        success: false,
        message: "Only draft or rejected requests can be edited."
      });
    }

    const allowedFields = [
      "title",
      "description",
      "category",
      "quantity",
      "unit",
      "estimatedBudget",
      "priority",
      "requiredBy"
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        request[field] = req.body[field];
      }
    });

    await request.save();

    res.status(200).json({
      success: true,
      message: "Procurement request updated successfully.",
      request
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE PROCUREMENT REQUEST
export const deleteRequest = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID."
      });
    }

    const request = await ProcurementRequest.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Procurement request not found."
      });
    }

    // Only draft requests can be deleted
    if (request.status !== "draft") {
      return res.status(400).json({
        success: false,
        message: "Only draft requests can be deleted."
      });
    }

    await request.deleteOne();

    res.status(200).json({
      success: true,
      message: "Procurement request deleted successfully."
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
