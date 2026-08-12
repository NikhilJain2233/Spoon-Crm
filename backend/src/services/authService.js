const bcrypt = require("bcryptjs");
const prisma = require("../config/prismaclient");

const registerAdmin = async ({ companyName, name, email, password }) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) throw new Error("User already exists");

  const existingCompany = await prisma.company.findFirst({ where: { name: companyName } });
  if (existingCompany) throw new Error("Company already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  return prisma.$transaction(async (tx) => {
    const company = await tx.company.create({
      data: { name: companyName, description: "" },
    });

    const user = await tx.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "ADMIN",
        status: "ACTIVE",
        companyId: company.id,
      },
    });

    return { company, user };
  });
};

const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.password) throw new Error("Invalid credentials");
  if (user.status !== "ACTIVE") throw new Error("Account is not active");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  await prisma.user.update({
    where: { id: user.id },
    data: { lastLogin: new Date() },
  });

  return user;
};

module.exports = { registerAdmin, loginUser };
