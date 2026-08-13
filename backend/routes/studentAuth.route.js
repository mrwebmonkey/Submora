import express from "express";
import { Router } from "express";
import {
  login,
  logout,
  register,
  getStudentData,
  isAuthenticated,
} from "../controllers/studentAuth.controller.js";
import checkToken from "../middleware/checkToken.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/data", checkToken, getStudentData);
router.get("/is-auth", checkToken, isAuthenticated);

export default router;
