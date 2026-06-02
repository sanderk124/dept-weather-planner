import { z } from "zod";

const MetricSchema = z.enum(["FAHRENHEIT", "CELCIUS"]);

const TemperatureSchema = z.object({
  temp: z.number(),
  metric: MetricSchema,
});

const WeatherInfoItemSchema = z.object({
  minTemp: z.number().int().nullable(),
  maxTemp: z.number().int().nullable(),
  title: z.string(),
  description: z.string(),
});

export const WeatherConfigSchema = z.object({
  temperature: TemperatureSchema,
  weatherInfo: z.array(WeatherInfoItemSchema),
});

export type WeatherConfig = z.infer<typeof WeatherConfigSchema>;
export type WeatherInfoItem = z.infer<typeof WeatherInfoItemSchema>;
export type Temperature = z.infer<typeof TemperatureSchema>;
export type Metric = z.infer<typeof MetricSchema>;