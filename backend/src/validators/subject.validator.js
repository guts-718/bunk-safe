import { z } from "zod";

export const createSubjectSchema = z.object({
  userId: z.string().min(1),
  name: z.string().min(1),
  targetPercentage: z.number().min(50).max(100).optional(),
});
