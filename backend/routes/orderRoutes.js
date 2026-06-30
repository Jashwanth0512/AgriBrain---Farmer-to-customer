const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const {
  createOrder,
  getMyOrders,
  getFarmerOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

router.post("/", protect, authorizeRoles("buyer", "admin"), createOrder);
router.get("/mine", protect, getMyOrders);
router.get("/farmer", protect, authorizeRoles("farmer", "admin"), getFarmerOrders);
router.put("/:id", protect, authorizeRoles("farmer", "admin"), updateOrderStatus);

module.exports = router;
