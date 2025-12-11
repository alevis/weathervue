import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { WindChart } from "@/components/weather/WindChart";
import { WeatherCard } from "@/components/weather/WeatherCard";
import { dummyWeatherData } from "@/lib/weatherData";
import { Wind, Gauge, Navigation, AlertTriangle } from "lucide-react";

const WindPage = () => {
  const { wind, current } = dummyWeatherData;

  const getWindDescription = (speed: number) => {
    if (speed < 5) return "Calm";
    if (speed < 15) return "Light breeze";
    if (speed < 25) return "Moderate";
    if (speed < 40) return "Strong";
    return "Very Strong";
  };

  const getBeaufortScale = (speed: number) => {
    if (speed < 1) return 0;
    if (speed < 6) return 1;
    if (speed < 12) return 2;
    if (speed < 20) return 3;
    if (speed < 29) return 4;
    if (speed < 39) return 5;
    return 6;
  };

  return (
    <DashboardLayout
      title="Wind Analysis"
      subtitle="Wind speed, direction, and patterns"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl p-5 border border-border">
            <Wind className="w-8 h-8 text-primary mb-3" />
            <p className="text-sm text-muted-foreground">Current Speed</p>
            <p className="text-3xl font-bold text-foreground">{wind.speed} km/h</p>
            <p className="text-xs text-primary font-medium mt-1">
              {getWindDescription(wind.speed)}
            </p>
          </div>

          <div className="bg-card rounded-xl p-5 border border-border">
            <Navigation
              className="w-8 h-8 text-accent mb-3"
              style={{ transform: `rotate(${wind.direction}deg)` }}
            />
            <p className="text-sm text-muted-foreground">Direction</p>
            <p className="text-3xl font-bold text-foreground">{wind.direction}°</p>
            <p className="text-xs text-accent font-medium mt-1">{current.windDirection}</p>
          </div>

          <div className="bg-card rounded-xl p-5 border border-border">
            <AlertTriangle className="w-8 h-8 text-weather-warm mb-3" />
            <p className="text-sm text-muted-foreground">Gusts</p>
            <p className="text-3xl font-bold text-foreground">{wind.gusts} km/h</p>
            <p className="text-xs text-weather-warm font-medium mt-1">
              +{wind.gusts - wind.speed} km/h
            </p>
          </div>

          <div className="bg-card rounded-xl p-5 border border-border">
            <Gauge className="w-8 h-8 text-chart-4 mb-3" />
            <p className="text-sm text-muted-foreground">Beaufort Scale</p>
            <p className="text-3xl font-bold text-foreground">
              {getBeaufortScale(wind.speed)}
            </p>
            <p className="text-xs text-chart-4 font-medium mt-1">
              {getWindDescription(wind.speed)}
            </p>
          </div>
        </div>

        {/* Wind Direction Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WeatherCard
            title="Wind Rose"
            icon={<Navigation className="w-4 h-4" />}
          >
            <WindChart data={wind} />
          </WeatherCard>

          {/* Hourly Wind Speed */}
          <WeatherCard
            title="Hourly Wind Speed"
            icon={<Wind className="w-4 h-4" />}
          >
            <div className="space-y-4">
              {wind.hourlyWind.map((hour, index) => (
                <div
                  key={hour.hour}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{hour.hour}</span>
                    <div className="flex items-center gap-2">
                      <Navigation
                        className="w-4 h-4 text-accent"
                        style={{ transform: `rotate(${hour.direction}deg)` }}
                      />
                      <span className="text-sm text-muted-foreground">
                        {hour.speed} km/h
                      </span>
                    </div>
                  </div>
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary/50 to-primary rounded-full transition-all duration-700"
                      style={{ width: `${(hour.speed / 30) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </WeatherCard>
        </div>

        {/* Wind Advisory */}
        <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl p-6 border border-accent/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Wind Advisory</h3>
              <p className="text-muted-foreground text-sm">
                Gusts up to {wind.gusts} km/h expected this afternoon. Consider securing
                loose outdoor items and exercise caution while driving high-profile
                vehicles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default WindPage;
