import { ForecastDay } from "../schema/forecast.scheme";
import ForecastRow from "./ForecastRow";

type Props = { days: ForecastDay[] };

export default function ForecastList({ days }: Props) {
  return (
    <table className="w-full text-description text-text">
      <caption className="sr-only">5-day weather forecast</caption>
      <tbody>
        {days.map((day) => (
          <ForecastRow key={day.date} day={day} />
        ))}
      </tbody>
    </table>
  );
}
