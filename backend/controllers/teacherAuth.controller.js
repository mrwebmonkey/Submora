import Teacher from "../models/teacher.model.js";
import Batch from "../models/batch.model.js";
import QuestionPaper from "../models/questionPaper.model.js";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { fullname, email, password } = req.body;

  // Validate input
  if (!fullname || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Full name, email, and password are required",
    });
  }

  try {
    // Check if teacher already exists
    const existingTeacher = await Teacher.findOne({ email });
    if (existingTeacher) {
      return res
        .status(400)
        .json({ success: false, message: "Teacher already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create teacher
    const newTeacher = new Teacher({
      fullname,
      email,
      password: hashedPassword,
    });

    await newTeacher.save();

    // JWT token generation
    const token = jwt.sign({ id: newTeacher._id, role: "teacher" }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict", // use None for cross-site cookies in production
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Set role in cookie
    res.cookie("role", "teacher", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(201).json({
      success: true,
      message: "Registered successfully",
      token,
    });
  } catch (error) {
    console.log("Error in teacher register controller:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  // Validate input
  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Email and password are required" });
  }

  try {
    // Check if teacher exists
    const teacher = await Teacher.findOne({ email });
    if (!teacher) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, teacher.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }

    // JWT token generation
    const token = jwt.sign({ id: teacher._id, role: "teacher" }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict", // use None for cross-site cookies in production
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Set role in cookie
    res.cookie("role", "teacher", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(200).json({
      success: true,
      message: "Logged in successfully",
      token,
    });
  } catch (error) {
    console.log("Error in teacher login controller:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const logout = (req, res) => {
  try {
    // Clear the cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict",
    });

    // Clear the role cookie
    res.clearCookie("role", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict",
    });

    res
      .status(200)
      .json({ success: true, message: "Logged out successfully!" });
  } catch (error) {
    console.log("Error in teacher logout controller:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getTeacherData = async (req, res) => {
  try {
    const { userId } = req;

    // Validate userId
    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: "User ID is required" });
    }

    // Find teacher by userId
    const teacher = await Teacher.findById(userId).select("-password");
    if (!teacher) {
      return res
        .status(404)
        .json({ success: false, message: "Teacher not found" });
    }

    // Fetch batch details for each ID in batchList
    const batchList = await Batch.find({
      _id: { $in: teacher.batchList },
    });

    // Fetch paper details for each ID in paperList
    const paperList = await QuestionPaper.find({
      _id: { $in: teacher.paperList },
    });

    // Return teacher data with full batch objects
    res.status(200).json({
      success: true,
      teacherData: {
        fullname: teacher.fullname,
        email: teacher.email,
        batchCount: teacher.batchCount,
        batchList, // now contains actual batch objects
        paperCount: teacher.paperCount,
        paperList, // now contains actual paper objects
      },
    });
  } catch (error) {
    console.log("Error in getTeacherData controller:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const isAuthenticated = (req, res) => {
  try {
    res
      .status(200)
      .json({ success: true, message: "teacher is authenticated" });
  } catch (error) {
    console.log("Error in teacher isAuthenticated controller:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
