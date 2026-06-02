import IntroPanel from "@/features/intro-panel/components/IntroPanel";
import ForecastSection from "@/features/forecast/components/ForecastSection";
import WeatherSection from "@/features/weather/components/WeatherSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main className="page-shell">
        <div className="page-container">
          <div className="app-grid lg:min-h-screen lg:grid-rows-layout">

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
