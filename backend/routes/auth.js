const express = require("express");
const router = express.Router();
const auth = require("../controllers/authController");
const upload = require("../middlewares/upload");
router.post("/signup", upload.single("avatar"), auth.signup);
router.post("/login", auth.login);
router.get("/logout", auth.logout);
router.put("/me/update", auth.protect, upload.single("avatar"), auth.updateProfile);
router.get("/me", auth.protect, auth.getUserProfile);
router.put("/password/update", auth.protect, auth.updatePassword);
router.post("/forgetPassword", auth.forgotPassword);
router.patch("/resetPassword/:token", auth.resetPassword);

module.exports = router;