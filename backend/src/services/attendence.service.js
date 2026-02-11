import AttendanceLog from "../../models/AttendenceLog.js";
import mongoose from "mongoose";

export const getAttendanceSummary = async (userId) => {
  const summary = await AttendanceLog.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $group: {
        _id: "$subjectId",
        totalConducted: { $sum: "$conducted" },
        totalAttended: { $sum: "$attended" },
      },
    },
  ]);

  return summary;
};

export const getSubjectHistory = async (subjectId) => {
  return AttendanceLog.find({ subjectId }).sort({ date: -1 });
};
