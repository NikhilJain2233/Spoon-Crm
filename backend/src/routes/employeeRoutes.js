const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validate = require("../middleware/validate");
const { employeeSchema, updateEmployeeSchema } = require("../validation/employeeValidation");
const {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

const router = express.Router();

router.get("/", authMiddleware, roleMiddleware("ADMIN", "MANAGER"), getAllEmployees);
router.get("/:id", authMiddleware, roleMiddleware("ADMIN", "MANAGER"), getEmployeeById);
router.post("/", authMiddleware, roleMiddleware("ADMIN"), validate(employeeSchema), createEmployee);
router.put("/:id", authMiddleware, roleMiddleware("ADMIN"), validate(updateEmployeeSchema), updateEmployee);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN"), deleteEmployee);

module.exports = router;
