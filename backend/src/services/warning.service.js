export const calculateAttendanceStatus = (
  attended,
  conducted,
  targetPercentage = 75
) => {
  if (conducted === 0) {
    return {
      percentage: 0,
      status: "safe",
      classesNeeded: 0,
    };
  }

  const percentage = (attended / conducted) * 100;

  let status = "safe";

  if (percentage < 65) {
    status = "critical";
  } else if (percentage < targetPercentage) {
    status = "warning";
  }

  let classesNeeded = 0;

  if (percentage < targetPercentage) {
    const targetDecimal = targetPercentage / 100;

    const required =
      (targetDecimal * conducted - attended) /
      (1 - targetDecimal);

    classesNeeded = Math.ceil(required > 0 ? required : 0);
  }

  return {
    percentage: Number(percentage.toFixed(2)),
    status,
    classesNeeded,
  };
};
