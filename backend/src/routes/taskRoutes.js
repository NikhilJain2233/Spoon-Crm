const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validate = require("../middleware/validate");
const { taskSchema, updateTaskSchema } = require("../validation/taskValidation");
const { createTask, getAllTasks, getTaskById, updateTask, deleteTask } = require("../controllers/taskController");

const router = express.Router();

router.get("/", authMiddleware, getAllTasks);
router.get("/:id", authMiddleware, getTaskById);
router.post("/", authMiddleware, roleMiddleware("ADMIN", "MANAGER"), validate(taskSchema), createTask);
router.put("/:id", authMiddleware, roleMiddleware("ADMIN", "MANAGER"), validate(updateTaskSchema), updateTask);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN", "MANAGER"), deleteTask);

module.exports = router;
