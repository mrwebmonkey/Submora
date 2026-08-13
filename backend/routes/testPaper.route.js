import Router from 'express'
import checkToken from '../middleware/checkToken.js';
import { createPaper, deletePaper, getAllPapers, getPaper, submitPaper } from '../controllers/testPaper.controller.js';

const router = Router()

router.post("/create", checkToken, createPaper);
router.delete("/delete/:id", checkToken, deletePaper);
router.get("/get/:id", checkToken, getPaper);
router.get("/getAll", checkToken, getAllPapers);
router.post("/submit", checkToken, submitPaper);

export default router;