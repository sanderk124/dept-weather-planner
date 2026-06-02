import { fahrenheitToCelsius } from "@/lib/functions/fahrenheitToCelsius";
import { formatDate } from "@/lib/functions/formatDate";
import { WeatherIcon } from "@/lib/functions/getWeatherIcon";
import { ForecastDay } from "../schema/forecast.scheme";

type Props = { day: ForecastDay };

export default function ForecastRow({ day }: Props) {
  const toC = (t: number) => day.metric === "FAHRENHEIT" ? fahrenheitToCelsius(t) : t;

  return (
    <tr className="border-b border-line text-description text-text">
      <td className="py-3 pr-3">
        <time dateTime={day.date}>{formatDate(day.date)}</time>
      </td>

      <td className="py-3 pr-3 text-text-muted ">
        <WeatherIcon description={day.condition.description} size={18} aria-hidden="true" />
      </td>

      <td className=" py-3 pr-3 whitespace-nowrap" aria-label={`${day.condition.description}, ${toC(day.minTemp)}° to ${toC(day.maxTemp)}°`}>
        {toC(day.minTemp)}° / {toC(day.maxTemp)}°
      </td>

      <td className="py-3 pr-3 whitespace-nowrap text-text-muted " aria-label={`Precipitation ${day.precipitation}mm`}>
        {day.precipitation}mm
      </td>

      <td className="py-3 whitespace-nowrap" aria-label={`Wind ${day.windDirection}`}>
        {day.windDirection}
      </td>
    </tr>
  );
}
