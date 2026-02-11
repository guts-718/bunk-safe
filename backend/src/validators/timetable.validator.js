import { z } from "zod";

export const timetableSchema = z.object({
  userId: z.string().min(1),
  subjectId: z.string().min(1),
  dayOfWeek: z.number().min(0).max(6),
  scheduledCount: z.number().min(1),
});
