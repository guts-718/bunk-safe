const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema(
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
    },
    dayOfWeek: {
      type: Number, // 0 (Sunday) - 6 (Saturday)
      required: true,
      min: 0,
      max: 6,
    },
    scheduledCount: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { timestamps: true }
);

timetableSchema.index({ userId: 1, dayOfWeek: 1 });

module.exports = mongoose.model("Timetable", timetableSchema);
