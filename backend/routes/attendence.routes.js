import express from "express";
import {addAttendance,  addExtraAttendance, getSummary, getHistory} from "../controllers/attendence.controller.js"
const router = express.Router();

router.post("/", addAttendance);
router.post("/extra", addExtraAttendance);
router.get("/summary", getSummary);
router.get("/history/:subjectId", getHistory);

export default router;
