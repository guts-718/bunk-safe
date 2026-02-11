const mongoose = require("mongoose");

const attendanceLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    conducted: {
      type: Number,
      required: true,
      min: 0,
    },
    attended: {
      type: Number,
      required: true,
      min: 0,
    },
    source: {
      type: String,
      enum: ["scheduled", "extra"],
      required: true,
    },
  },
  { timestamps: true }
);

attendanceLogSchema.index({ userId: 1, date: 1 });
attendanceLogSchema.index({ subjectId: 1, date: 1 });

module.exports = mongoose.model("AttendanceLog", attendanceLogSchema);
