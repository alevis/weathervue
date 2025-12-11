import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PrecipitationChart } from "@/components/weather/PrecipitationChart";
import { WeatherCard } from "@/components/weather/WeatherCard";
import { dummyWeatherData } from "@/lib/weatherData";
import { CloudRain, Droplets, Snowflake, Umbrella } from "lucide-react";

const Precipitation = () => {
  const { precipitation, hourly, daily } = dummyWeatherData;

  const totalRainfall = precipitation.reduce((sum, m) => sum + m.rainfall, 0);
  const totalSnowfall = precipitation.reduce((sum, m) => sum + m.snowfall, 0);
  const avgMonthlyRain = Math.round(totalRainfall / precipitation.length);
  const rainyDays = daily.filter((d) => d.precipitation > 30).length;

  return (
    <DashboardLayout
      title="Precipitation Analysis"
      subtitle="Rainfall and snowfall patterns throughout the year"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-weather-rainy/20 to-weather-rainy/5 rounded-xl p-5 border border-weather-rainy/20">
            <Droplets className="w-8 h-8 text-weather-rainy mb-3" />
            <p className="text-sm text-muted-foreground">Annual Rainfall</p>
            <p className="text-3xl font-bold text-foreground">{totalRainfall}mm</p>
          </div>

          <div className="bg-gradient-to-br from-weather-cold/20 to-weather-cold/5 rounded-xl p-5 border border-weather-cold/20">
            <Snowflake className="w-8 h-8 text-weather-cold mb-3" />
            <p className="text-sm text-muted-foreground">Annual Snowfall</p>
            <p className="text-3xl font-bold text-foreground">{totalSnowfall}mm</p>
          </div>

          <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl p-5 border border-primary/20">
            <CloudRain className="w-8 h-8 text-primary mb-3" />
            <p className="text-sm text-muted-foreground">Avg Monthly</p>
            <p className="text-3xl font-bold text-foreground">{avgMonthlyRain}mm</p>
          </div>

          <div className="bg-gradient-to-br from-chart-4/20 to-chart-4/5 rounded-xl p-5 border border-chart-4/20">
            <Umbrella className="w-8 h-8 text-chart-4 mb-3" />
            <p className="text-sm text-muted-foreground">Rainy Days</p>
            <p className="text-3xl font-bold text-foreground">{rainyDays}/7</p>
            <p className="text-xs text-chart-4 font-medium mt-1">This week</p>
          </div>
        </div>

        {/* Annual Precipitation Chart */}
        <WeatherCard
          title="Annual Precipitation"
          icon={<CloudRain className="w-4 h-4" />}
        >
          <PrecipitationChart data={precipitation} />
        </WeatherCard>

        {/* Hourly Precipitation Forecast */}
        <WeatherCard
          title="Today's Precipitation Forecast"
          icon={<Droplets className="w-4 h-4" />}
        >
          <div className="grid grid-cols-6 md:grid-cols-12 gap-2">
            {hourly.map((hour, index) => (
              <div
                key={hour.hour}
                className="flex flex-col items-center p-2 rounded-lg bg-secondary/30 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="text-xs text-muted-foreground mb-2">{hour.hour}</span>
                <div className="relative w-full h-20 bg-secondary rounded overflow-hidden">
                  <div
                    className="absolute bottom-0 w-full bg-weather-rainy/60 rounded transition-all duration-500"
                    style={{ height: `${hour.precipitation}%` }}
                  />
                </div>
                <span className="text-xs font-medium mt-2">{hour.precipitation}%</span>
              </div>
            ))}
          </div>
        </WeatherCard>

        {/* Weekly Summary */}
        <WeatherCard title="Weekly Precipitation Summary" icon={<span>📅</span>}>
          <div className="grid grid-cols-7 gap-3">
            {daily.map((day, index) => (
              <div
                key={day.day}
                className="text-center p-3 rounded-lg bg-secondary/30 animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <p className="font-medium mb-2">{day.day}</p>
                <div className="relative w-full h-24 bg-secondary rounded-lg overflow-hidden mb-2">
                  <div
                    className="absolute bottom-0 w-full bg-gradient-to-t from-weather-rainy to-weather-rainy/30 rounded-b-lg transition-all duration-700"
                    style={{ height: `${day.precipitation}%` }}
                  />
                </div>
                <p className="text-sm font-semibold text-weather-rainy">{day.precipitation}%</p>
              </div>
            ))}
          </div>
        </WeatherCard>
      </div>
    </DashboardLayout>
  );
};

export default Precipitation;
