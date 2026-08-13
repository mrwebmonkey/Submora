import Student from "../models/student.model.js";
import Project from "../models/project.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { fullname, email, password, universityRollNumber } = req.body;

  //validate input
  if (!fullname || !email || !password || !universityRollNumber) {
    return res.status(400).json({
      success: false,
      message:
        "Full name, email, password, and university roll number are required",
    });
  }

  try {
    // Check if user already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res
        .status(400)
        .json({ success: false, message: "Student already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newStudent = new Student({
      fullname,
      email,
      password: hashedPassword,
      universityRollNumber,
    });

    await newStudent.save();

    //jwt token generation
    const token = jwt.sign({ id: newStudent._id, role: "student" }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict", // use None for cross-site cookies in production
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // set role in cookie
    res.cookie("role", "student", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res
      .status(201)
      .json({ success: true, message: "Registered successfully", token });
  } catch (error) {
    console.log("Error in student register controller:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  //validate input
  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Email and password are required" });
  }

  try {
    // Check if student exists
    const student = await Student.findOne({ email });
    if (!student) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }

    //jwt token generation
    const token = jwt.sign({ id: student._id, role: "student" }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set token in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict", // use None for cross-site cookies in production
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // set role in cookie
    res.cookie("role", "student", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res
      .status(200)
      .json({ success: true, message: "Logged in successfully", token });
  } catch (error) {
    console.log("Error in student login controller:", error);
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
    console.log("Error in student logout controller:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getStudentData = async (req, res) => {
  try {
    const { userId } = req;

    // Validate userId
    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: "User ID is required" });
    }

    // find teacher by userId
    const student = await Student.findById(userId).select("-password");

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    // Fetch project details for each ID in projectList
    const projectList = await Project.find({
      _id: { $in: student.projectList },
    });

    // Return student data
    res.status(200).json({
      success: true,
      studentData: {
        fullname: student.fullname,
        email: student.email,
        universityRollNumber: student.universityRollNumber,
        projectCount: student.projectCount,
        projectList,
      },
    });
  } catch (error) {
    console.log("Error in getStudentData controller:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const isAuthenticated = (req, res) => {
  try {
    res
      .status(200)
      .json({ success: true, message: "student is authenticated" });
  } catch (error) {
    console.log("Error in student isAuthenticated controller:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
