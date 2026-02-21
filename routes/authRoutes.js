import express from "express";
import { login, register } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { validateLogin, validateRegister } from "../middleware/validation.js";

const router = express.Router();

// Register user
router.post("/registerUser", validateRegister, register);

// Login user
router.post("/loginUser", validateLogin, login);

// Get user profile (add this route)
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
    },
  });
});

// Logout user (add this route)
router.post("/logout", protect, (req, res) => {
  res.clearCookie("token").status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

export default router;
