import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { TemperatureChart } from "@/components/weather/TemperatureChart";
import { WeatherCard } from "@/components/weather/WeatherCard";
import { dummyWeatherData, getConditionIcon } from "@/lib/weatherData";
import { Thermometer, TrendingUp, TrendingDown } from "lucide-react";

const Temperature = () => {
  const { hourly, daily, current } = dummyWeatherData;

  const weekHighs = daily.map((d) => d.high);
  const weekLows = daily.map((d) => d.low);
  const avgHigh = Math.round(weekHighs.reduce((a, b) => a + b, 0) / weekHighs.length);
  const avgLow = Math.round(weekLows.reduce((a, b) => a + b, 0) / weekLows.length);
  const maxTemp = Math.max(...weekHighs);
  const minTemp = Math.min(...weekLows);

  return (
    <DashboardLayout
      title="Temperature Analysis"
      subtitle="Detailed temperature trends and forecasts"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl p-5 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Thermometer className="w-5 h-5 text-weather-warm" />
              <span className="text-sm text-muted-foreground">Current</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{current.temperature}°</p>
            <p className="text-sm text-muted-foreground mt-1">
              {getConditionIcon(current.condition)} {current.condition}
            </p>
          </div>

          <div className="bg-card rounded-xl p-5 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-weather-hot" />
              <span className="text-sm text-muted-foreground">Week High</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{maxTemp}°</p>
            <p className="text-sm text-muted-foreground mt-1">Avg: {avgHigh}°</p>
          </div>

          <div className="bg-card rounded-xl p-5 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-5 h-5 text-weather-cold" />
              <span className="text-sm text-muted-foreground">Week Low</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{minTemp}°</p>
            <p className="text-sm text-muted-foreground mt-1">Avg: {avgLow}°</p>
          </div>

          <div className="bg-card rounded-xl p-5 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🌡️</span>
              <span className="text-sm text-muted-foreground">Range</span>
            </div>
            <p className="text-4xl font-bold text-foreground">{maxTemp - minTemp}°</p>
            <p className="text-sm text-muted-foreground mt-1">This week</p>
          </div>
        </div>

        {/* Hourly Temperature Chart */}
        <WeatherCard
          title="Hourly Temperature"
          icon={<Thermometer className="w-4 h-4" />}
          className="col-span-full"
        >
          <TemperatureChart data={hourly} />
        </WeatherCard>

        {/* Daily Temperature Breakdown */}
        <WeatherCard title="Daily Temperature Range" icon={<span>📊</span>}>
          <div className="space-y-4">
            {daily.map((day, index) => (
              <div
                key={day.day}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="w-12 font-medium">{day.day}</span>
                    <span className="text-2xl">{getConditionIcon(day.condition)}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-weather-cold font-medium">{day.low}°</span>
                    <span className="text-weather-hot font-medium">{day.high}°</span>
                  </div>
                </div>
                <div className="h-3 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-weather-cold via-weather-warm to-weather-hot rounded-full transition-all duration-700"
                    style={{
                      width: `${((day.high - day.low) / (maxTemp - minTemp + 5)) * 100}%`,
                      marginLeft: `${((day.low - minTemp + 2) / (maxTemp - minTemp + 10)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </WeatherCard>
      </div>
    </DashboardLayout>
  );
};

export default Temperature;
