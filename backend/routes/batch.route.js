import { Router } from "express";
import checkToken from "../middleware/checkToken.js";
import { createBatch, deleteBatch, deleteSubmission, getBatchSubmissions, updateBatch } from "../controllers/batch.controller.js";


const router = Router();

router.post("/", checkToken, createBatch);
router.put("/:id", checkToken, updateBatch);
router.delete("/:id", checkToken, deleteBatch);
router.get("/:id/submissions", checkToken, getBatchSubmissions);
router.delete("/:id/submissions/:projectId", checkToken, deleteSubmission);


export default router;
