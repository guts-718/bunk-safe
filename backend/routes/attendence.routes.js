import express from "express";
import {addAttendance, getSummary, getHistory} from "../controllers/attendence.controller.js"
const router = express.Router();

router.post("/", addAttendance);
router.get("/summary", getSummary);
router.get("/history/:subjectId", getHistory);

export default router;
