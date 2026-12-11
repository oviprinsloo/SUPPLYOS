import express from "express";

import {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser
} from "../controllers/authController.js";

import {
  protect,
  authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes
router.post("/logout", protect, logoutUser);
router.get("/me", protect, getCurrentUser);

// Example: procurement managers and admins only
router.get(
  "/manager-access",
  protect,
  authorizeRoles("admin", "procurement_manager"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome to the procurement management area"
    });
  }
);

export default router;