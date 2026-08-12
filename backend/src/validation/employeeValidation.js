const { z } = require("zod");

const employeeSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["MANAGER", "EMPLOYEE"]).default("EMPLOYEE"),
  departmentId: z.number(),
});

const updateEmployeeSchema = z.object({
  name: z.string().min(3).optional(),
  email: z.string().email().optional(),
  role: z.enum(["MANAGER", "EMPLOYEE"]).optional(),
  departmentId: z.number().optional(),
});

module.exports = { employeeSchema, updateEmployeeSchema };
