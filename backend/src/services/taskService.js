const prisma = require("../config/prismaclient");

const taskSelect = {
  id: true,
  title: true,
  description: true,
  status: true,
  priority: true,
  deadline: true,
  createdAt: true,
  updatedAt: true,
  user: { select: { id: true, name: true, email: true, role: true } },
  project: {
    select: {
      id: true,
      title: true,
      status: true,
      department: { select: { id: true, name: true } },
    },
  },
};

const ensureProject = async (projectId, companyId, tx = prisma) => {
  const project = await tx.project.findFirst({ where: { id: projectId, companyId } });
  if (!project) throw new Error("Project not found");
};

const ensureAssignee = async (userId, companyId, tx = prisma) => {
  const user = await tx.user.findFirst({ where: { id: userId, companyId } });
  if (!user) throw new Error("Assignee not found");
};

const createTask = async (companyId, data) => {
  await ensureProject(data.projectId, companyId);
  await ensureAssignee(data.assignedTo, companyId);

  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority,
      deadline: data.deadline,
      assignedTo: data.assignedTo,
      projectId: data.projectId,
      history: { create: { action: "CREATED", description: "Task created" } },
    },
    select: taskSelect,
  });
};

const getAllTasks = async (companyId) => {
  return prisma.task.findMany({
    where: { project: { companyId } },
    orderBy: { createdAt: "desc" },
    select: taskSelect,
  });
};

const getTaskById = async (taskId, companyId) => {
  return prisma.task.findFirst({
    where: { id: taskId, project: { companyId } },
    select: { ...taskSelect, history: { orderBy: { createdAt: "desc" } } },
  });
};

const updateTask = async (taskId, companyId, data) => {
  const task = await prisma.task.findFirst({ where: { id: taskId, project: { companyId } } });
  if (!task) throw new Error("Task not found");
  if (data.projectId) await ensureProject(data.projectId, companyId);
  if (data.assignedTo) await ensureAssignee(data.assignedTo, companyId);

  return prisma.$transaction(async (tx) => {
    const updatedTask = await tx.task.update({
      where: { id: taskId },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.status && { status: data.status }),
        ...(data.priority && { priority: data.priority }),
        ...(data.deadline !== undefined && { deadline: data.deadline }),
        ...(data.assignedTo && { assignedTo: data.assignedTo }),
        ...(data.projectId && { projectId: data.projectId }),
      },
      select: taskSelect,
    });

    await tx.taskHistory.create({ data: { taskId, action: "UPDATED", description: "Task updated" } });
    return updatedTask;
  });
};

const deleteTask = async (taskId, companyId) => {
  const task = await prisma.task.findFirst({ where: { id: taskId, project: { companyId } } });
  if (!task) throw new Error("Task not found");

  await prisma.$transaction(async (tx) => {
    await tx.taskHistory.deleteMany({ where: { taskId } });
    await tx.task.delete({ where: { id: taskId } });
  });
};

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };
