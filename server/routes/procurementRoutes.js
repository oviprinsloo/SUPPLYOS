
import express from "express";

import {
  createRequest,
  getRequests,
  getRequestById,
  updateRequest,
  deleteRequest
} from "../controllers/procurementController.js";

import {
  protect,
  authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// All procurement routes require authentication
router.use(protect);

// Only admins and procurement managers can manage requests
router.use(
  authorizeRoles("admin", "procurement_manager")
);

router.post("/", createRequest);

router.get("/", getRequests);

router.get("/:id", getRequestById);

router.put("/:id", updateRequest);

router.delete("/:id", deleteRequest);

export default router;
