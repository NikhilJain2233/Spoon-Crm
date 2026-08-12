const prisma = require("../config/prismaclient");

const getCompanyById = async (companyId) => {
  return prisma.company.findUnique({
    where: { id: companyId },
    select: { id: true, name: true, description: true, createdAt: true, updatedAt: true },
  });
};

const updateCompany = async (companyId, data) => {
  return prisma.company.update({
    where: { id: companyId },
    data,
    select: { id: true, name: true, description: true, createdAt: true, updatedAt: true },
  });
};

module.exports = { getCompanyById, updateCompany };
