import cors from "cors";
import express, { json } from "express";
import attendence_router from "../routes/attendence.routes.js";
import subject_router from "../routes/subject.routes.js";
import timetable_router from "../routes/timetable.routes.js";
import dashboard_router from "../routes/dashboard.routes.js";
//import telegram_router from "../routes/telegram.routes.js";
import error_middleware from "../middlewares/error.middleware.js";
import dotenv from "dotenv";
import dns from "node:dns/promises";
dns.setServers(["1.1.1.1"]);
dotenv.config();


const app = express();
app.use(cors());
app.use(json());

app.use("/api/attendance", attendence_router);
app.use("/api/subjects", subject_router);
app.use("/api/timetable", timetable_router);

app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "BunkSafe API running" });
});


app.use("/api/dashboard", dashboard_router);
//app.use("/api/telegram", telegram_router);

app.use(error_middleware);

export default app;
