const Subject = require("../models/Subject");

exports.createSubject = async (req, res, next) => {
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

exports.getSubjects = async (req, res, next) => {
  try {
    const { userId } = req.query;

    const subjects = await Subject.find({ userId, isActive: true });

    res.json(subjects);
  } catch (err) {
    next(err);
  }
};

exports.updateSubject = async (req, res, next) => {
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

exports.deleteSubject = async (req, res, next) => {
  try {
    await Subject.findByIdAndUpdate(req.params.id, {
      isActive: false,
    });

    res.json({ message: "Subject deactivated" });
  } catch (err) {
    next(err);
  }
};
