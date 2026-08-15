import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./lib/db.js";

import studentAuthRouter from "./routes/studentAuth.route.js";
import teacherAuthRouter from "./routes/teacherAuth.route.js";
import checkToken from "./middleware/checkToken.js";
import batchRouter from "./routes/batch.route.js";
import projectRouter from "./routes/project.route.js";
import testPaperRouter from "./routes/testPaper.route.js";

const app = express();
const PORT = process.env.PORT || 5000;
connectDB();

const allowedOrigins = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(express.json({ limit: '100mb' })); // Increased limit for large file uploads
app.use(express.urlencoded({ limit: '100mb', extended: true })); // Increased limit
app.use(cookieParser());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

//api endpoints
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/api/auth/role", checkToken, (req, res) => {
  try {
    const role = req.cookies.role;
    if (!role)
      return res.status(401).json({ success: false, message: "No role found" });

    return res.status(200).json({ success: true, role });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

app.use("/api/student/auth", studentAuthRouter);
app.use("/api/teacher/auth", teacherAuthRouter);

app.use("/api/batch", batchRouter);
app.use("/api/project", projectRouter);

app.use("/api/testPaper", testPaperRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} 👍`);
});
