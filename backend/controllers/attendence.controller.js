import AttendanceLog from "../models/AttendenceLog.js";
import mongoose from "mongoose";

export const addAttendance = async (req, res, next) => {
  try {
    const log = await AttendanceLog.create(req.body);
    res.status(201).json(log);
  } catch (err) {
    next(err);
  }
};

export const getSummary = async (req, res, next) => {
  try {
    const { userId } = req.query;

    const summary = await AttendanceLog.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: "$subjectId",
          totalConducted: { $sum: "$conducted" },
          totalAttended: { $sum: "$attended" },
        },
      },
    ]);

    res.json(summary);
  } catch (err) {
    next(err);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    const history = await AttendanceLog.find({
      subjectId: req.params.subjectId,
    }).sort({ date: -1 });

    res.json(history);
  } catch (err) {
    next(err);
  }
};
