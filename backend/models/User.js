const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    telegramId: {
      type: String,
      unique: true,
      sparse: true,
    },
    reminderTime: {
      type: String,
      default: "21:30",
    },
    timezone: {
      type: String,
      default: "Asia/Kolkata",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
