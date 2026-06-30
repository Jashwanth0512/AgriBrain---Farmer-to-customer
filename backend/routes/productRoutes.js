const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  createProduct,
  getMyProducts,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.get("/", getProducts);
router.get("/mine", protect, authorizeRoles("farmer", "admin"), getMyProducts);
router.get("/:id", getProductById);
router.post("/", protect, authorizeRoles("farmer", "admin"), upload.array("images", 4), createProduct);
router.put("/:id", protect, authorizeRoles("farmer", "admin"), upload.array("images", 4), updateProduct);
router.delete("/:id", protect, authorizeRoles("farmer", "admin"), deleteProduct);

module.exports = router;
