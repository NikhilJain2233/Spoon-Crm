const bcrypt = require("bcryptjs");
const prisma = require("../config/prismaclient");

const userSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  status: true,
  createdAt: true,
  departments: {
    select: {
      isLead: true,
      department: { select: { id: true, name: true, description: true } },
    },
  },
};

const createEmployee = async ({ name, email, password, role, departmentId, companyId }) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) throw new Error("Employee already exists");

  const department = await prisma.department.findFirst({ where: { id: departmentId, companyId } });
  if (!department) throw new Error("Department not found");

  const hashedPassword = await bcrypt.hash(password, 10);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: { name, email, password: hashedPassword, role, status: "ACTIVE", companyId },
      select: userSelect,
    });

    await tx.departmentMember.create({
      data: { userId: user.id, departmentId, isLead: role === "MANAGER" },
    });

    return user;
  });
};

const getAllEmployees = async (companyId) => {
  return prisma.user.findMany({ where: { companyId }, select: userSelect, orderBy: { createdAt: "desc" } });
};

const getEmployeeById = async (employeeId, companyId) => {
  return prisma.user.findFirst({ where: { id: employeeId, companyId }, select: userSelect });
};

const updateEmployee = async (employeeId, companyId, data) => {
  const employee = await prisma.user.findFirst({ where: { id: employeeId, companyId } });
  if (!employee) throw new Error("Employee not found");

  if (data.departmentId) {
    const department = await prisma.department.findFirst({ where: { id: data.departmentId, companyId } });
    if (!department) throw new Error("Department not found");
  }

  return prisma.$transaction(async (tx) => {
    const updatedEmployee = await tx.user.update({
      where: { id: employeeId },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.email && { email: data.email }),
        ...(data.role && { role: data.role }),
      },
      select: userSelect,
    });

    if (data.departmentId) {
      await tx.departmentMember.deleteMany({ where: { userId: employeeId } });
      await tx.departmentMember.create({
        data: { userId: employeeId, departmentId: data.departmentId, isLead: data.role === "MANAGER" },
      });
    }

    return updatedEmployee;
  });
};

const deleteEmployee = async (employeeId, companyId) => {
  const employee = await prisma.user.findFirst({ where: { id: employeeId, companyId } });
  if (!employee) throw new Error("Employee not found");
  if (employee.role === "ADMIN") throw new Error("Admin users cannot be deleted from employee management");

  const assignedTaskCount = await prisma.task.count({
    where: {
      assignedTo: employeeId,
      project: { companyId },
    },
  });

  if (assignedTaskCount > 0) {
    throw new Error("Reassign or delete this employee's tasks before deleting the employee");
  }

  await prisma.$transaction(async (tx) => {
    await tx.departmentMember.deleteMany({ where: { userId: employeeId } });
    await tx.projectMember.deleteMany({ where: { userId: employeeId } });
    await tx.user.delete({ where: { id: employeeId } });
  });
};

module.exports = { createEmployee, getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee };
