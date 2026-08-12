const companyService = require("../services/companyService");

const getCompany = async (req, res) => {
  try {
    const company = await companyService.getCompanyById(req.user.companyId);
    res.status(200).json({ success: true, data: company });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateCompany = async (req, res) => {
  try {
    const company = await companyService.updateCompany(req.user.companyId, req.body);
    res.status(200).json({ success: true, message: "Company updated successfully", data: company });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getCompany, updateCompany };
