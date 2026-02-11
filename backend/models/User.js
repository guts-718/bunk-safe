import mongoose from "mongoose";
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

export default  mongoose.model("User", userSchema);
