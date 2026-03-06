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

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email },
      attributes: ["id", "name", "email", "password", "role"],
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password",
      });
    }

    const token = buildToken(user.id);

    return res.status(200).json({
      status: "success",
      message: "Login successful",
      data: {
        user: buildAuthPayload(user),
        token,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      status: "error",
      message: "An internal server error occurred",
    });
  }
};

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({
      where: { email },
      attributes: ["id"],
    });

    if (existingUser) {
      return res.status(409).json({
        status: "error",
        message: "A user with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, PASSWORD_SALT_ROUNDS);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      created_at: new Date(),
    });

    return res.status(201).json({
      status: "success",
      message: "User registered successfully",
      data: {
        user: buildAuthPayload(user),
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({
      status: "error",
      message: "An internal server error occurred",
    });
  }
};

module.exports = { login, register };
