const prisma = require("../config/prismaclient");

const projectSelect = {
  id: true,
  title: true,
  description: true,
  status: true,
  priority: true,
  deadline: true,
  createdAt: true,
  updatedAt: true,
  department: { select: { id: true, name: true } },
  members: { select: { user: { select: { id: true, name: true, email: true, role: true } } } },
  tasks: { select: { id: true, title: true, status: true, priority: true, deadline: true } },
};

const ensureDepartment = async (departmentId, companyId, tx = prisma) => {
  const department = await tx.department.findFirst({ where: { id: departmentId, companyId } });
  if (!department) throw new Error("Department not found");
};

const ensureUsers = async (userIds, companyId, tx = prisma) => {
  if (!userIds.length) return;
  const users = await tx.user.findMany({ where: { id: { in: userIds }, companyId }, select: { id: true } });
  if (users.length !== userIds.length) throw new Error("One or more project members were not found");
};

const createProject = async (companyId, data) => {
  await ensureDepartment(data.departmentId, companyId);
  await ensureUsers(data.memberIds, companyId);

  return prisma.$transaction(async (tx) => {
    const project = await tx.project.create({
      data: {
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
        deadline: data.deadline,
        companyId,
        departmentId: data.departmentId,
      },
    });

    if (data.memberIds.length) {
      await tx.projectMember.createMany({
        data: data.memberIds.map((userId) => ({ projectId: project.id, userId })),
        skipDuplicates: true,
      });
    }

    return tx.project.findFirst({ where: { id: project.id, companyId }, select: projectSelect });
  });
};

const getAllProjects = async (companyId) => {
  return prisma.project.findMany({ where: { companyId }, orderBy: { createdAt: "desc" }, select: projectSelect });
};

const getProjectById = async (projectId, companyId) => {
  return prisma.project.findFirst({ where: { id: projectId, companyId }, select: projectSelect });
};

const updateProject = async (projectId, companyId, data) => {
  const project = await prisma.project.findFirst({ where: { id: projectId, companyId } });
  if (!project) throw new Error("Project not found");
  if (data.departmentId) await ensureDepartment(data.departmentId, companyId);
  if (data.memberIds) await ensureUsers(data.memberIds, companyId);

  return prisma.$transaction(async (tx) => {
    await tx.project.update({
      where: { id: projectId },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.status && { status: data.status }),
        ...(data.priority && { priority: data.priority }),
        ...(data.deadline !== undefined && { deadline: data.deadline }),
        ...(data.departmentId && { departmentId: data.departmentId }),
      },
    });

    if (data.memberIds) {
      await tx.projectMember.deleteMany({ where: { projectId } });
      if (data.memberIds.length) {
        await tx.projectMember.createMany({
          data: data.memberIds.map((userId) => ({ projectId, userId })),
          skipDuplicates: true,
        });
      }
    }

    return tx.project.findFirst({ where: { id: projectId, companyId }, select: projectSelect });
  });
};

const deleteProject = async (projectId, companyId) => {
  const project = await prisma.project.findFirst({ where: { id: projectId, companyId } });
  if (!project) throw new Error("Project not found");

  await prisma.$transaction(async (tx) => {
    await tx.taskHistory.deleteMany({ where: { task: { projectId } } });
    await tx.task.deleteMany({ where: { projectId } });
    await tx.projectMember.deleteMany({ where: { projectId } });
    await tx.project.delete({ where: { id: projectId } });
  });
};

module.exports = { createProject, getAllProjects, getProjectById, updateProject, deleteProject };
