import { z } from "zod";

const MetricSchema = z.enum(["FAHRENHEIT", "CELCIUS"]);

const ForecastDaySchema = z.object({
  date: z.iso.datetime(),
  condition: z.object({
    description: z.string(),
    icon: z.string(),
  }),
  minTemp: z.number(),
  maxTemp: z.number(),
  metric: MetricSchema,
  windDirection: z.string(),
  precipitation: z.number(),
});

export const ForecastResponseSchema = z.object({
  forecast: z.array(ForecastDaySchema),
});


export const SubscribeResponseSchema = z.object({
  email: z.email("E-mail not valid").trim(),
});

export type SubscribeResponse = z.infer<typeof SubscribeResponseSchema>;
export type ForecastDay = z.infer<typeof ForecastDaySchema>;
export type Forecast = z.infer<typeof ForecastResponseSchema>;