const taskService = require("../services/taskService");

const createTask = async (req, res) => {
  try {
    const data = await taskService.createTask(req.user.companyId, req.body);
    res.status(201).json({ success: true, message: "Task created successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllTasks = async (req, res) => {
  try {
    const data = await taskService.getAllTasks(req.user.companyId);
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getTaskById = async (req, res) => {
  try {
    const data = await taskService.getTaskById(Number(req.params.id), req.user.companyId);
    if (!data) return res.status(404).json({ success: false, message: "Task not found" });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const data = await taskService.updateTask(Number(req.params.id), req.user.companyId, req.body);
    res.status(200).json({ success: true, message: "Task updated successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    await taskService.deleteTask(Number(req.params.id), req.user.companyId);
    res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };
