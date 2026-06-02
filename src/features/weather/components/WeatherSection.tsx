import { getThingsTodo } from "@/features/things-to-do/actions/getThingsTodo";
import ActivityList from "@/features/things-to-do/components/ActivityList";
import { getWeather } from "../services/get-weather";
import WeatherCard from "./WeatherCard";

export default async function WeatherSection() {
  const [weather, { activities }] = await Promise.all([
    getWeather(),
    getThingsTodo(),
  ]);

  return (
    <section
      aria-label="Weather and activities"
      className="grid-section-right bg-panel lg:overflow-y-auto"
    >
      <div className="content-column-right flex flex-col gap-8 py-8">
        <WeatherCard
          temp={weather.temp}
          title={weather.title}
          description={weather.description}
        />
        <ActivityList activities={activities} temp={weather.temp} />
      </div>
    </section>
  );
}
