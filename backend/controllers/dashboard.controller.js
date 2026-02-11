import AttendanceLog from "../models/AttendenceLog.js";
import Subject from "../models/Subject.js";
import mongoose from "mongoose";
import dashboardService from "../src/services/dashboard.service.js";
export const getDashboard = async (req, res, next) => {
  try {
    const { userId } = req.query;
    const data = await dashboardService.getDashboardData(userId);

    res.json(data);
  } catch (err) {
    next(err);
  }
};
