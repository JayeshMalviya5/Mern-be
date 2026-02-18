const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const PASSWORD_SALT_ROUNDS = Number(process.env.PASSWORD_SALT_ROUNDS || 10);
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

const sanitizeEmail = (email = "") => email.trim().toLowerCase();

const buildAuthPayload = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const buildToken = (userId) => jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

const ALLOWED_ROLES = new Set(["USER", "ADMIN", "VENDOR"]);

const validateRegisterInput = ({ name, email, password, role }) => {
  if (!name?.trim() || !email?.trim() || !password) {
    return "All fields are required";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }

  if (!ALLOWED_ROLES.has(role)) {
    return "Invalid role";
  }

  return null;
};

const login = async (req, res) => {
  try {
    const email = sanitizeEmail(req.body.email);
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({
      where: { email },
      attributes: ["id", "name", "email", "password", "role"],
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = buildToken(user.id);

    return res.status(200).json({
      message: "Login successful",
      token,
      user: buildAuthPayload(user),
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const register = async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = sanitizeEmail(req.body.email);
    const password = req.body.password;
    const role = req.body.role || "USER";

    const validationError = validateRegisterInput({ name, email, password, role });
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const existingUser = await User.findOne({
      where: { email },
      attributes: ["id"],
    });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, PASSWORD_SALT_ROUNDS);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      created_at: new Date(),
    });

    const token = buildToken(user.id);

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: buildAuthPayload(user),
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { login, register };
