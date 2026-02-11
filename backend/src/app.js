const express = require("express");

const app = express();

app.use(express.json());

app.use("/api/subjects", require("./routes/subject.routes"));
app.use("/api/timetable", require("./routes/timetable.routes"));
app.use("/api/attendance", require("./routes/attendance.routes"));
app.use("/api/dashboard", require("./routes/dashboard.routes"));
app.use("/api/telegram", require("./routes/telegram.routes"));

app.use(require("./middlewares/error.middleware"));

module.exports = app;
