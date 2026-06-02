import { getThingsToDo } from "@/features/things-to-do/services/get-things-to-do";
import ActivityList from "@/features/things-to-do/components/ActivityList";
import { getWeather } from "../services/get-weather";
import WeatherCard from "./WeatherCard";

export default async function WeatherSection() {
  const [weather, { activities }] = await Promise.all([
    getWeather(),
    getThingsToDo(),
  ]);

  return (
    <section
      aria-label="Weather and activities"
      className="col-span-4 grid grid-cols-subgrid bg-panel lg:col-start-9 lg:col-span-8 lg:row-start-1 lg:row-span-2 lg:overflow-y-auto"
    >
      <div className="col-span-4 px-4 flex flex-col gap-8 py-8 lg:col-start-2 lg:col-span-5 lg:px-0">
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
