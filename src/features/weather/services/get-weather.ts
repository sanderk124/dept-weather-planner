import { WeatherConfigSchema } from "../schema/weather.scheme";
import { fahrenheitToCelsius } from "@/lib/functions/fahrenheitToCelsius";
import {
  getWeatherInfoByTemperature,
  formatWeatherTitle,
} from "../../../lib/functions/getWeatherInfoByTemperature";

export type WeatherResult = {
  temp: number;
  title: string;
  description: string;
};

export async function getWeather(): Promise<WeatherResult> {
  const res = await fetch(
    "https://dept-frontend-case.deptagency.com/api/get-weather"
  );
  if (!res.ok) throw new Error(`Failed to fetch weather: ${res.status}`);

  const data = await res.json();
  const result = WeatherConfigSchema.safeParse(data);

  if (!result.success) {
    throw new Error(
      `Weather API response no longer matches schema: ${result.error.message}`
    );
  }

  const { temp: rawTemp, metric } = result.data.temperature;
  const celsius =
    metric === "FAHRENHEIT" ? fahrenheitToCelsius(rawTemp) : rawTemp;

  const weatherInfo = getWeatherInfoByTemperature(
    result.data.weatherInfo,
    celsius
  );
  if (!weatherInfo) {
    throw new Error(`No weather info found for temperature: ${celsius}°C`);
  }

  return {
    temp: celsius,
    title: formatWeatherTitle(weatherInfo.title, celsius),
    description: weatherInfo.description,
  };
}
