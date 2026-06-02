import type { WeatherInfoItem } from "../../features/weather/schema/weather.scheme";

export function getWeatherInfoByTemperature(
  weatherInfo: WeatherInfoItem[],
  celsius: number
): WeatherInfoItem | undefined {
  return weatherInfo.find((item) => {
    const minOk = item.minTemp === null || celsius >= item.minTemp;
    const maxOk = item.maxTemp === null || celsius <= item.maxTemp;

    return minOk && maxOk;
  });
}

export function formatWeatherTitle(title: string, celsius: number): string {
  return title.replace("{{ CELCIUS }}", String(celsius));
}