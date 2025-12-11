import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CurrentWeatherCard } from "@/components/weather/CurrentWeatherCard";
import { DailyForecastCard } from "@/components/weather/DailyForecastCard";
import { TemperatureChart } from "@/components/weather/TemperatureChart";
import { WeatherCard } from "@/components/weather/WeatherCard";
import { dummyWeatherData } from "@/lib/weatherData";
import { Calendar, Clock, Sun, Umbrella, Wind, Thermometer } from "lucide-react";

const Index = () => {
  const { current, hourly, daily } = dummyWeatherData;

  return (
    <DashboardLayout 
      title="Weather Overview" 
      subtitle={`Last updated: ${new Date().toLocaleTimeString()}`}
    >
      <div className="space-y-6">
        {/* Current Weather */}
        <CurrentWeatherCard data={current} />

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Hourly Temperature */}
          <WeatherCard title="Hourly Forecast" icon={<Clock className="w-4 h-4" />}>
            <TemperatureChart data={hourly} />
          </WeatherCard>

          {/* 7-Day Forecast */}
          <WeatherCard title="7-Day Forecast" icon={<Calendar className="w-4 h-4" />}>
            <DailyForecastCard data={daily} />
          </WeatherCard>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="stat-card rounded-3xl p-6 border border-weather-sunny/30 group cursor-default" style={{ '--card-accent': 'hsl(var(--weather-sunny))' } as React.CSSProperties}>
            <div className="w-12 h-12 rounded-2xl bg-weather-sunny/15 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Sun className="w-6 h-6 text-weather-sunny" />
            </div>
            <p className="text-sm text-muted-foreground font-medium">UV Index</p>
            <p className="text-4xl font-extrabold text-foreground mt-1">{current.uvIndex}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-weather-sunny animate-pulse" />
              <p className="text-xs text-weather-sunny font-semibold">High</p>
            </div>
          </div>

          <div className="stat-card rounded-3xl p-6 border border-primary/30 group cursor-default" style={{ '--card-accent': 'hsl(var(--primary))' } as React.CSSProperties}>
            <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Umbrella className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground font-medium">Rain Chance</p>
            <p className="text-4xl font-extrabold text-foreground mt-1">{hourly[6]?.precipitation || 0}%</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <p className="text-xs text-primary font-semibold">Evening</p>
            </div>
          </div>

          <div className="stat-card rounded-3xl p-6 border border-chart-3/30 group cursor-default" style={{ '--card-accent': 'hsl(var(--chart-3))' } as React.CSSProperties}>
            <div className="w-12 h-12 rounded-2xl bg-chart-3/15 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Wind className="w-6 h-6 text-chart-3" />
            </div>
            <p className="text-sm text-muted-foreground font-medium">Wind</p>
            <p className="text-4xl font-extrabold text-foreground mt-1">{current.windDirection}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-chart-3 animate-pulse" />
              <p className="text-xs text-chart-3 font-semibold">{current.windSpeed} km/h</p>
            </div>
          </div>

          <div className="stat-card rounded-3xl p-6 border border-accent/30 group cursor-default" style={{ '--card-accent': 'hsl(var(--accent))' } as React.CSSProperties}>
            <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Thermometer className="w-6 h-6 text-accent" />
            </div>
            <p className="text-sm text-muted-foreground font-medium">Feels Like</p>
            <p className="text-4xl font-extrabold text-foreground mt-1">{current.feelsLike}°</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <p className="text-xs text-accent font-semibold">
                {current.feelsLike > current.temperature ? "Warmer" : "Cooler"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
