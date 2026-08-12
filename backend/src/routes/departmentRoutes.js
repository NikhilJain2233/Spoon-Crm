const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validate = require("../middleware/validate");
const { departmentSchema } = require("../validation/departmentValidation");
const {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} = require("../controllers/departmentController");

const router = express.Router();

router.get("/", authMiddleware, getAllDepartments);
router.get("/:id", authMiddleware, getDepartmentById);
router.post("/", authMiddleware, roleMiddleware("ADMIN"), validate(departmentSchema), createDepartment);
router.put("/:id", authMiddleware, roleMiddleware("ADMIN"), validate(departmentSchema), updateDepartment);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN"), deleteDepartment);

module.exports = router;
