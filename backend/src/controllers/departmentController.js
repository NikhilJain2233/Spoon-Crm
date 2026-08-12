const departmentService = require("../services/departmentService");

const createDepartment = async (req, res) => {
  try {
    const data = await departmentService.createDepartment({ ...req.body, companyId: req.user.companyId });
    res.status(201).json({ success: true, message: "Department created successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllDepartments = async (req, res) => {
  try {
    const data = await departmentService.getAllDepartments(req.user.companyId);
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getDepartmentById = async (req, res) => {
  try {
    const data = await departmentService.getDepartmentById(Number(req.params.id), req.user.companyId);
    if (!data) return res.status(404).json({ success: false, message: "Department not found" });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateDepartment = async (req, res) => {
  try {
    const data = await departmentService.updateDepartment(Number(req.params.id), req.user.companyId, req.body);
    res.status(200).json({ success: true, message: "Department updated successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteDepartment = async (req, res) => {
  try {
    await departmentService.deleteDepartment(Number(req.params.id), req.user.companyId);
    res.status(200).json({ success: true, message: "Department deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createDepartment, getAllDepartments, getDepartmentById, updateDepartment, deleteDepartment };
