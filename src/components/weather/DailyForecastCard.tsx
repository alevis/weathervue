import { DailyForecast, getConditionIcon } from "@/lib/weatherData";
import { Droplets } from "lucide-react";

interface DailyForecastCardProps {
  data: DailyForecast[];
}

export function DailyForecastCard({ data }: DailyForecastCardProps) {
  return (
    <div className="space-y-2">
      {data.map((day, index) => (
        <div
          key={day.day}
          className="group flex items-center justify-between p-4 rounded-2xl bg-secondary/30 hover:bg-secondary/60 transition-all duration-300 animate-fade-in cursor-default"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <div className="flex items-center gap-4 min-w-[120px]">
            <span className="font-semibold text-foreground w-12">{day.day}</span>
            <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{getConditionIcon(day.condition)}</span>
          </div>
          
          <div className="flex items-center gap-3 flex-1 max-w-[220px]">
            <div className="flex items-center gap-1 text-xs text-primary font-medium min-w-[50px]">
              <Droplets className="w-3 h-3" />
              <span>{day.precipitation}%</span>
            </div>
            <div className="flex-1 h-2.5 bg-secondary rounded-full overflow-hidden shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-primary/60 via-primary to-accent rounded-full transition-all duration-700 ease-out"
                style={{ 
                  width: `${((day.high - day.low) / 20) * 100}%`,
                  marginLeft: `${((day.low - 10) / 30) * 100}%`
                }}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 min-w-[90px] justify-end">
            <span className="text-muted-foreground text-sm">{day.low}°</span>
            <span className="font-bold text-lg text-foreground">{day.high}°</span>
          </div>
        </div>
      ))}
    </div>
  );
}
