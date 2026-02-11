import Subject from "../../models/Subject.js";
import { getAttendanceSummary } from "./attendence.service.js";
import { calculateAttendanceStatus } from "./warning.service.js";

const getDashboardData = async (userId) => {
  const summary = await getAttendanceSummary(userId);
  const subjects = await Subject.find({ userId });

  const formatted = summary.map((record) => {
    const subject = subjects.find(
      (s) => s._id.toString() === record._id.toString()
    );

    const attended = record.totalAttended;
    const conducted = record.totalConducted;

    const {
      percentage,
      status,
      classesNeeded,
    } = calculateAttendanceStatus(
      attended,
      conducted,
      subject?.targetPercentage || 75
    );

    return {
      subjectId: record._id,
      subjectName: subject?.name || "Unknown",
      attended,
      conducted,
      percentage,
      status,
      classesNeeded,
    };
  });

  return formatted;
};

export default getDashboardData;