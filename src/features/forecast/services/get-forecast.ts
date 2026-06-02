import { ForecastResponseSchema, Forecast, ForecastDay } from "../schema/forecast.scheme";
import { UPCOMING_DAYS } from "../constants/forecast.constants";

export async function getForecast(): Promise<Forecast> {
  const res = await fetch("https://dept-frontend-case.deptagency.com/api/get-forecast", {
    next: { revalidate: 1800 },
  });

  if (!res.ok) throw new Error(`Failed to fetch forecast: ${res.status}`);

  const data = await res.json();
  const result = ForecastResponseSchema.safeParse(data);

  if (!result.success) {
    throw new Error(`Forecast API response no longer matches schema: ${result.error.message}`);
  }

  return result.data;
}

export async function getUpcomingForecast(): Promise<ForecastDay[]> {
  const { forecast } = await getForecast();
  return forecast.slice(0, UPCOMING_DAYS);
}