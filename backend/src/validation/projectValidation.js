const { z } = require("zod");

const projectSchema = z.object({
  title: z.string().min(3, "Project title must be at least 3 characters"),
  description: z.string().optional().default(""),
  status: z.enum(["PLANNING", "ACTIVE", "COMPLETED", "ON_HOLD"]).optional().default("PLANNING"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).optional().default("MEDIUM"),
  deadline: z.coerce.date().optional(),
  departmentId: z.number(),
  memberIds: z.array(z.number()).optional().default([]),
});

const updateProjectSchema = projectSchema.partial();

module.exports = { projectSchema, updateProjectSchema };
