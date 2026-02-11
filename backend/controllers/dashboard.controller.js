import AttendanceLog from "../models/AttendenceLog.js";
import Subject from "../models/Subject.js";
import mongoose from "mongoose";

export const getDashboard = async (req, res, next) => {
  try {
    const { userId } = req.query;

    const results = await AttendanceLog.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId) } },
      {
        $group: {
          _id: "$subjectId",
          conducted: { $sum: "$conducted" },
          attended: { $sum: "$attended" },
        },
      },
    ]);

    const subjects = await Subject.find({ userId });

    const formatted = results.map(r => {
      const subject = subjects.find(
        s => s._id.toString() === r._id.toString()
      );

      const percentage =
        r.conducted === 0
          ? 0
          : ((r.attended / r.conducted) * 100).toFixed(2);

      let status = "safe";
      if (percentage < 65) status = "critical";
      else if (percentage < 75) status = "warning";

      return {
        subject: subject?.name,
        attended: r.attended,
        conducted: r.conducted,
        percentage,
        status,
      };
    });

    res.json(formatted);
  } catch (err) {
    next(err);
  }
};
