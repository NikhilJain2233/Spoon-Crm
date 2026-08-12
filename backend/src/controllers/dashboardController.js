const prisma = require("../config/prismaclient");

const getDashboard = async (req, res) => {
  try {
    const { companyId } = req.user;
    const [employees, departments, projects, tasks, completedTasks, pendingTasks, overdueTasks] = await Promise.all([
      prisma.user.count({ where: { companyId } }),
      prisma.department.count({ where: { companyId } }),
      prisma.project.count({ where: { companyId } }),
      prisma.task.count({ where: { project: { companyId } } }),
      prisma.task.count({ where: { status: "DONE", project: { companyId } } }),
      prisma.task.count({ where: { status: { in: ["TODO", "IN_PROGRESS", "REVIEW"] }, project: { companyId } } }),
      prisma.task.count({ where: { status: { not: "DONE" }, deadline: { lt: new Date() }, project: { companyId } } }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        employees,
        departments,
        projects,
        tasks,
        completedTasks,
        pendingTasks,
        overdueTasks,
        productivity: tasks ? Math.round((completedTasks / tasks) * 100) : 0,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDashboard };
