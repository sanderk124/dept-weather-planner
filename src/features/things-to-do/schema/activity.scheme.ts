import { z } from "zod";

const ActivitySchema = z.object({
    id: z.string(),
    title: z.string(),
    shortDescription: z.string(),
    description: z.string(),
    minTemp: z.number().int().nullable(),
    maxTemp: z.number().int().nullable(),
    images: z.array(z.url()),
    mainImageUrl: z.url(),
});

export const ActivitiesSchema = z.object({
  activities: z.array(ActivitySchema),
});

export type Activities = z.infer<typeof ActivitiesSchema>;
export type Activity = z.infer<typeof ActivitySchema>;