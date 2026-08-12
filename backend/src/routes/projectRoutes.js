const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validate = require("../middleware/validate");
const { projectSchema, updateProjectSchema } = require("../validation/projectValidation");
const {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

const router = express.Router();

router.get("/", authMiddleware, getAllProjects);
router.get("/:id", authMiddleware, getProjectById);
router.post("/", authMiddleware, roleMiddleware("ADMIN", "MANAGER"), validate(projectSchema), createProject);
router.put("/:id", authMiddleware, roleMiddleware("ADMIN", "MANAGER"), validate(updateProjectSchema), updateProject);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN", "MANAGER"), deleteProject);

module.exports = router;
