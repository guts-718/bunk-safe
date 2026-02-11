import Subject from "../models/Subject.js";

export const createSubject = async (req, res, next) => {
  try {
    const { userId, name, targetPercentage } = req.body;

    const subject = await Subject.create({
      userId,
      name,
      targetPercentage,
    });

    res.status(201).json(subject);
  } catch (err) {
    next(err);
  }
};

export const getSubjects = async (req, res, next) => {
  try {
    const { userId } = req.query;

    const subjects = await Subject.find({ userId, isActive: true });

    res.json(subjects);
  } catch (err) {
    next(err);
  }
};

export const updateSubject = async (req, res, next) => {
  try {
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(subject);
  } catch (err) {
    next(err);
  }
};

export const deleteSubject = async (req, res, next) => {
  try {
    await Subject.findByIdAndUpdate(req.params.id, {
      isActive: false,
    });

    res.json({ message: "Subject deactivated" });
  } catch (err) {
    next(err);
  }
};
