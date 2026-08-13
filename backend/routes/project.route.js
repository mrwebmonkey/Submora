import { Router } from "express";
import checkToken from "../middleware/checkToken.js";
import {
  createProject,
  deleteProject,
  getProjectData,
  reviewProject,
} from "../controllers/project.controller.js";
import upload from "../middleware/multer.js";

const router = Router();

router.post(
  "/",
  checkToken,
  upload.fields([
    { name: "screenshots", maxCount: 3 },
    { name: "videoDemo", maxCount: 1 },
  ]),
  createProject,
);

router.delete("/:id", checkToken, deleteProject);

router.get("/:id/data", checkToken, getProjectData);

router.patch("/:projectId/review", checkToken, reviewProject);

export default router;
