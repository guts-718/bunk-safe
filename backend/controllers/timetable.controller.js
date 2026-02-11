import Timetable from "../models/Timetable.js";

export const addTimetableEntry = async (req, res, next) => {
  try {
    const entry = await Timetable.create(req.body);
    res.status(201).json(entry);
  } catch (err) {
    next(err);
  }
}


export const getTimetable = async (req, res, next) => {
  try {
    const { userId } = req.query;

    const timetable = await Timetable.find({ userId })
      .populate("subjectId");

    res.json(timetable);
  } catch (err) {
    next(err);
  }
};

export const updateTimetableEntry = async (req, res, next) => {
  try {
    const updated = await Timetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

export const deleteTimetableEntry = async (req, res, next) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.json({ message: "Timetable entry deleted" });
  } catch (err) {
    next(err);
  }
};
