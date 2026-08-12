const projectService = require("../services/projectService");

const createProject = async (req, res) => {
  try {
    const data = await projectService.createProject(req.user.companyId, req.body);
    res.status(201).json({ success: true, message: "Project created successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllProjects = async (req, res) => {
  try {
    const data = await projectService.getAllProjects(req.user.companyId);
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getProjectById = async (req, res) => {
  try {
    const data = await projectService.getProjectById(Number(req.params.id), req.user.companyId);
    if (!data) return res.status(404).json({ success: false, message: "Project not found" });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const data = await projectService.updateProject(Number(req.params.id), req.user.companyId, req.body);
    res.status(200).json({ success: true, message: "Project updated successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    await projectService.deleteProject(Number(req.params.id), req.user.companyId);
    res.status(200).json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createProject, getAllProjects, getProjectById, updateProject, deleteProject };
