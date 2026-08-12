const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const { getCompany, updateCompany } = require("../controllers/companyController");

const router = express.Router();

router.get("/", authMiddleware, getCompany);
router.put("/", authMiddleware, roleMiddleware("ADMIN"), updateCompany);

module.exports = router;
