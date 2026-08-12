const employeeService = require("../services/employeeService");

const createEmployee = async (req, res) => {
  try {
    const data = await employeeService.createEmployee({ ...req.body, companyId: req.user.companyId });
    res.status(201).json({ success: true, message: "Employee created successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllEmployees = async (req, res) => {
  try {
    const data = await employeeService.getAllEmployees(req.user.companyId);
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const data = await employeeService.getEmployeeById(Number(req.params.id), req.user.companyId);
    if (!data) return res.status(404).json({ success: false, message: "Employee not found" });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const data = await employeeService.updateEmployee(Number(req.params.id), req.user.companyId, req.body);
    res.status(200).json({ success: true, message: "Employee updated successfully", data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    await employeeService.deleteEmployee(Number(req.params.id), req.user.companyId);
    res.status(200).json({ success: true, message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createEmployee, getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee };
