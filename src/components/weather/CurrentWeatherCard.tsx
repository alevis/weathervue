import { CurrentWeather, getConditionIcon } from "@/lib/weatherData";
import { MapPin, Droplets, Wind, Eye, Gauge } from "lucide-react";

interface CurrentWeatherCardProps {
  data: CurrentWeather;
}

export function CurrentWeatherCard({ data }: CurrentWeatherCardProps) {
  return (
    <div className="hero-card rounded-3xl p-8 animate-fade-in text-white relative z-10">
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-white/80 mb-3">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold tracking-wide">{data.location}</span>
            </div>
            <div className="flex items-end gap-6">
              <div>
                <span className="text-8xl font-extrabold tracking-tight drop-shadow-lg">
                  {data.temperature}°
                </span>
                <p className="text-white/70 mt-2 text-lg">
                  Feels like {data.feelsLike}°
                </p>
              </div>
            </div>
          </div>
          <div className="text-[120px] leading-none animate-float drop-shadow-2xl">
            {getConditionIcon(data.condition)}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/20">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-white/60 font-medium">Humidity</p>
              <p className="text-xl font-bold">{data.humidity}%</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/20">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-white/60 font-medium">Wind</p>
              <p className="text-xl font-bold">{data.windSpeed} km/h</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/20">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-white/60 font-medium">Visibility</p>
              <p className="text-xl font-bold">{data.visibility} km</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 transition-all hover:bg-white/20">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Gauge className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-white/60 font-medium">Pressure</p>
              <p className="text-xl font-bold">{data.pressure} hPa</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
