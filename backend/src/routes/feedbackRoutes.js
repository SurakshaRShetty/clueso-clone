import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// SUBMIT FEEDBACK
router.post("/", (req, res) => {
  const { feedback } = req.body;

  if (!feedback) {
    return res.status(400).json({ message: "Feedback is required" });
  }

  res.json({
    success: true,
    message: "Feedback received",
    feedback,
  });
});

// PROTECTED ROUTE EXAMPLE
router.get("/secure", authMiddleware, (req, res) => {
  res.json({
    message: "Protected feedback route accessed",
    user: req.user,
  });
});

export default router;
