import express from "express";
import {addAttendance,  addExtraAttendance, getSummary, getHistory} from "../controllers/attendence.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { attendanceSchema, extraAttendanceSchema } from "../validators/attendence.validator.js";



const router = express.Router();

router.post("/", validate(attendanceSchema), addAttendance);
router.post("/extra", validate(extraAttendanceSchema), addExtraAttendance);
router.get("/summary", getSummary);
router.get("/history/:subjectId", getHistory);

export default router;
