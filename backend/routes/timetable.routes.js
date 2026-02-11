import express from "express";
import {addTimetableEntry, getTimetable, updateTimetableEntry, deleteTimetableEntry} from "../controllers/timetable.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { timetableSchema } from "../validators/timetable.validator.js";

const router = express.Router();

router.post("/", validate(timetableSchema), addTimetableEntry);
router.get("/", getTimetable);
router.put("/:id", validate(timetableSchema),  updateTimetableEntry);
router.delete("/:id", deleteTimetableEntry);

export default router;
