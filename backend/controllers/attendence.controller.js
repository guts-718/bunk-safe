import AttendanceLog from "../models/AttendenceLog.js";
import mongoose from "mongoose";
import {
  getAttendanceSummary,
  getSubjectHistory,
} from "../src/services/attendence.service.js";


export const addAttendance = async (req, res, next) => {
  try {
    const log = await AttendanceLog.create(req.body);
    res.status(201).json(log);
  } catch (err) {
    next(err);
  }
};

export const addExtraAttendance = async (req, res, next) => {
  try {
    const { userId, subjectId, count, date } = req.body;

    if (!count || count <= 0) {
      return res.status(400).json({
        message: "Count must be greater than 0",
      });
    }

    const log = await AttendanceLog.create({
      userId,
      subjectId,
      date: date || new Date(),
      conducted: count,
      attended: count,
      source: "extra",
    });

    res.status(201).json(log);
  } catch (err) {
    next(err);
  }
};


export const getSummary = async (req, res, next) => {
  try {
    const { userId } = req.query;
    const summary = await attendanceService.getAttendanceSummary(userId);

    res.json(summary);
  } catch (err) {
    next(err);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    const history = await attendanceService.getSubjectHistory(
      req.params.subjectId
    );
    res.json(history);
  } catch (err) {
    next(err);
  }
};
