const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const {
  createFarm,
  getMyFarms,
  updateFarm,
  deleteFarm,
} = require("../controllers/farmController");

router.post("/", protect, authorizeRoles("farmer", "admin"), createFarm);
router.get("/mine", protect, authorizeRoles("farmer", "admin"), getMyFarms);
router.put("/:id", protect, authorizeRoles("farmer", "admin"), updateFarm);
router.delete("/:id", protect, authorizeRoles("farmer", "admin"), deleteFarm);

module.exports = router;
