import { UPCOMING_DAYS } from "../constants/forecast.constants";
import { getUpcomingForecast } from "../services/get-forecast";
import ForecastList from "./ForecastList";
import SubscribeForm from "./SubscribeForm";

export default async function ForecastSection() {
  const days = await getUpcomingForecast();

  return (
    <section
      aria-labelledby="forecast-title"
      className="col-span-4 grid grid-cols-subgrid bg-panel lg:col-span-8 lg:row-start-2"
    >
      <div className="col-span-4 px-4 flex flex-col py-8 lg:col-start-3 lg:col-span-5 lg:px-0">
        <h2 id="forecast-title" className="text-heading-6 font-semi text-text-muted mb-4">
          Upcoming {UPCOMING_DAYS} days
        </h2>

        <ForecastList days={days} />

        <div className="mt-auto">
          <hr className="border-line mb-8 w-full lg:w-[120%]" />
          <SubscribeForm />
        </div>
      </div>
    </section>
  );
}
