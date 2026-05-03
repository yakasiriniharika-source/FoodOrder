const express = require("express");
const router = express.Router({ mergeParams: true });
const menuCtrl = require("../controllers/menuController");
const { protect } = require("../controllers/authController");
const { authorizeRoles } = require("../middlewares/authorizeRoles");

router.get("/", menuCtrl.getMenus);
router.post("/", protect, authorizeRoles("admin"), menuCtrl.createMenu);
router.patch("/:menuId/addItem", protect, authorizeRoles("admin"), menuCtrl.addItemToMenu);
router.delete("/:menuId/:catId", protect, authorizeRoles("admin"), menuCtrl.deleteMenuCategory);

module.exports = router;