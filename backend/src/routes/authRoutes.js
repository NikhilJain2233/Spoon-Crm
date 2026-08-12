const express = require("express");
const auth = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { registerSchema, loginSchema } = require("../validation/authValidation");
const { register, login, getMe } = require("../controllers/authController");

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/me", auth, getMe);
router.get("/test", (req, res) => res.send("Auth route working"));

module.exports = router;
