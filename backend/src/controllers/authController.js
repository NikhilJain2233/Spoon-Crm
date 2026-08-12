const jwt = require("jsonwebtoken");
const authService = require("../services/authService");

const buildToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, companyId: user.companyId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

const serializeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  companyId: user.companyId,
});

const register = async (req, res) => {
  try {
    const { company, user } = await authService.registerAdmin(req.body);
    res.status(201).json({
      success: true,
      message: "Company and admin created successfully",
      token: buildToken(user),
      company: { id: company.id, name: company.name },
      user: serializeUser(user),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const user = await authService.loginUser(req.body);
    res.status(200).json({
      success: true,
      message: "Login successful",
      token: buildToken(user),
      user: serializeUser(user),
    });
  } catch (error) {
    res.status(401).json({ success: false, message: error.message });
  }
};

const getMe = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};

module.exports = { register, login, getMe };
