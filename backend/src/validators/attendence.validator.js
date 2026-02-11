import { z } from "zod";

export const attendanceSchema = z.object({
  userId: z.string().min(1),
  subjectId: z.string().min(1),
  date: z.string().optional(),
  conducted: z.number().min(0),
  attended: z.number().min(0),
  source: z.enum(["scheduled", "extra"]),
});

export const extraAttendanceSchema = z.object({
  userId: z.string().min(1),
  subjectId: z.string().min(1),
  count: z.number().min(1),
  date: z.string().optional(),
});
