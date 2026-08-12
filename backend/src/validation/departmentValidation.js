const { z } = require("zod");

const departmentSchema = z.object({
  name: z.string().min(3, "Department name must be at least 3 characters"),
  description: z.string().min(3, "Description must be at least 3 characters"),
});

module.exports = { departmentSchema };
