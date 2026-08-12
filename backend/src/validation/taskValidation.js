const { z } = require("zod");

const taskSchema = z.object({
  title: z.string().min(3, "Task title must be at least 3 characters"),
  description: z.string().optional().default(""),
  status: z.enum(["TODO", "IN_PROGRESS", "REVIEW", "DONE"]).optional().default("TODO"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).optional().default("MEDIUM"),
  deadline: z.coerce.date().optional(),
  assignedTo: z.number(),
  projectId: z.number(),
});

const updateTaskSchema = taskSchema.partial();

module.exports = { taskSchema, updateTaskSchema };
