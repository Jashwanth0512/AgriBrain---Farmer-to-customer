const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const {
  getCropAdvice,
  generateProductDescription,
  buyerAssistant,
  dashboardInsights,
} = require("../controllers/aiController");

router.post("/crop-advice", protect, authorizeRoles("farmer", "admin"), getCropAdvice);
router.post("/product-description", protect, authorizeRoles("farmer", "admin"), generateProductDescription);
router.post("/buyer-assistant", protect, authorizeRoles("buyer", "admin"), buyerAssistant);
router.get("/dashboard-insights", protect, dashboardInsights);

module.exports = router;
