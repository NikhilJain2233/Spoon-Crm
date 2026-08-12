const prisma = require("../config/prismaclient");

const createDepartment = async ({ name, description, companyId }) => {
  const existingDepartment = await prisma.department.findFirst({ where: { name, companyId } });
  if (existingDepartment) throw new Error("Department already exists");
  return prisma.department.create({ data: { name, description, companyId } });
};

const getAllDepartments = async (companyId) => {
  return prisma.department.findMany({
    where: { companyId },
    include: { _count: { select: { members: true, projects: true } } },
    orderBy: { createdAt: "desc" },
  });
};

const getDepartmentById = async (departmentId, companyId) => {
  return prisma.department.findFirst({
    where: { id: departmentId, companyId },
    include: {
      members: { select: { isLead: true, user: { select: { id: true, name: true, email: true, role: true } } } },
      projects: { select: { id: true, title: true, status: true, priority: true } },
    },
  });
};

const updateDepartment = async (departmentId, companyId, data) => {
  const department = await prisma.department.findFirst({ where: { id: departmentId, companyId } });
  if (!department) throw new Error("Department not found");
  return prisma.department.update({ where: { id: departmentId }, data });
};

const deleteDepartment = async (departmentId, companyId) => {
  const department = await prisma.department.findFirst({ where: { id: departmentId, companyId } });
  if (!department) throw new Error("Department not found");

  const projectCount = await prisma.project.count({ where: { departmentId, companyId } });
  if (projectCount > 0) throw new Error("Move or delete department projects before deleting this department");

  await prisma.$transaction(async (tx) => {
    await tx.departmentMember.deleteMany({ where: { departmentId } });
    await tx.department.delete({ where: { id: departmentId } });
  });
};

module.exports = { createDepartment, getAllDepartments, getDepartmentById, updateDepartment, deleteDepartment };
