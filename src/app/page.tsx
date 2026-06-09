import IntroPanel from "@/features/intro-panel/components/IntroPanel";
import ForecastSection from "@/features/forecast/components/ForecastSection";
import WeatherSection from "@/features/weather/components/WeatherSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main className="w-full min-w-[320px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="grid grid-cols-4 gap-x-3 lg:min-h-screen lg:grid-cols-16 lg:grid-rows-[auto_1fr]">

            <IntroPanel />
            <ForecastSection />

            <WeatherSection />

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
