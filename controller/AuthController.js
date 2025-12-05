import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import dotenv from 'dotenv'
dotenv.config();

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. check empty
    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // 2. check email exists
    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // 3. hash password
    const hash = await bcrypt.hash(password, 10);

    // 4. create user
    const user = await User.create(name, email, hash);

    res.json({
      message: "User registered successfully!",
      userId: user.insertId,
    });
  } catch (error) {
    console.log("Register Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    console.log("JWT SECRET VALUE:", process.env.JWT_SECRET); // Debug

    const token = jwt.sign(
      { id: user.id, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ message: "Login successful", token });
  } catch (error) {
    console.log("Login Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};
