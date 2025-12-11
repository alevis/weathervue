export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  precipitation: PrecipitationData[];
  wind: WindData;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'snowy';
  uvIndex: number;
  visibility: number;
  pressure: number;
  location: string;
  updatedAt: string;
}

export interface HourlyForecast {
  hour: string;
  temperature: number;
  condition: string;
  precipitation: number;
}

export interface DailyForecast {
  day: string;
  high: number;
  low: number;
  condition: string;
  precipitation: number;
}

export interface PrecipitationData {
  month: string;
  rainfall: number;
  snowfall: number;
}

export interface WindData {
  speed: number;
  direction: number;
  gusts: number;
  hourlyWind: { hour: string; speed: number; direction: number }[];
}

export const dummyWeatherData: WeatherData = {
  current: {
    temperature: 24,
    feelsLike: 26,
    humidity: 65,
    windSpeed: 12,
    windDirection: "NE",
    condition: "sunny",
    uvIndex: 7,
    visibility: 16,
    pressure: 1015,
    location: "San Francisco, CA",
    updatedAt: new Date().toISOString(),
  },
  hourly: [
    { hour: "Now", temperature: 24, condition: "sunny", precipitation: 0 },
    { hour: "1PM", temperature: 25, condition: "sunny", precipitation: 0 },
    { hour: "2PM", temperature: 27, condition: "sunny", precipitation: 0 },
    { hour: "3PM", temperature: 28, condition: "cloudy", precipitation: 10 },
    { hour: "4PM", temperature: 27, condition: "cloudy", precipitation: 15 },
    { hour: "5PM", temperature: 25, condition: "cloudy", precipitation: 20 },
    { hour: "6PM", temperature: 23, condition: "rainy", precipitation: 45 },
    { hour: "7PM", temperature: 21, condition: "rainy", precipitation: 60 },
    { hour: "8PM", temperature: 19, condition: "rainy", precipitation: 40 },
    { hour: "9PM", temperature: 18, condition: "cloudy", precipitation: 20 },
    { hour: "10PM", temperature: 17, condition: "cloudy", precipitation: 10 },
    { hour: "11PM", temperature: 16, condition: "cloudy", precipitation: 5 },
  ],
  daily: [
    { day: "Mon", high: 28, low: 16, condition: "sunny", precipitation: 5 },
    { day: "Tue", high: 26, low: 15, condition: "cloudy", precipitation: 20 },
    { day: "Wed", high: 22, low: 14, condition: "rainy", precipitation: 80 },
    { day: "Thu", high: 24, low: 13, condition: "cloudy", precipitation: 30 },
    { day: "Fri", high: 27, low: 15, condition: "sunny", precipitation: 10 },
    { day: "Sat", high: 29, low: 17, condition: "sunny", precipitation: 0 },
    { day: "Sun", high: 30, low: 18, condition: "sunny", precipitation: 5 },
  ],
  precipitation: [
    { month: "Jan", rainfall: 98, snowfall: 12 },
    { month: "Feb", rainfall: 86, snowfall: 8 },
    { month: "Mar", rainfall: 72, snowfall: 3 },
    { month: "Apr", rainfall: 45, snowfall: 0 },
    { month: "May", rainfall: 28, snowfall: 0 },
    { month: "Jun", rainfall: 8, snowfall: 0 },
    { month: "Jul", rainfall: 2, snowfall: 0 },
    { month: "Aug", rainfall: 4, snowfall: 0 },
    { month: "Sep", rainfall: 12, snowfall: 0 },
    { month: "Oct", rainfall: 38, snowfall: 0 },
    { month: "Nov", rainfall: 65, snowfall: 2 },
    { month: "Dec", rainfall: 92, snowfall: 10 },
  ],
  wind: {
    speed: 12,
    direction: 45,
    gusts: 28,
    hourlyWind: [
      { hour: "12AM", speed: 8, direction: 30 },
      { hour: "3AM", speed: 6, direction: 35 },
      { hour: "6AM", speed: 10, direction: 40 },
      { hour: "9AM", speed: 14, direction: 45 },
      { hour: "12PM", speed: 18, direction: 50 },
      { hour: "3PM", speed: 22, direction: 55 },
      { hour: "6PM", speed: 16, direction: 60 },
      { hour: "9PM", speed: 12, direction: 50 },
    ],
  },
};

export const getConditionIcon = (condition: string): string => {
  const icons: Record<string, string> = {
    sunny: "☀️",
    cloudy: "☁️",
    rainy: "🌧️",
    stormy: "⛈️",
    snowy: "❄️",
  };
  return icons[condition] || "🌤️";
};

export const getConditionColor = (condition: string): string => {
  const colors: Record<string, string> = {
    sunny: "text-weather-sunny",
    cloudy: "text-weather-cloudy",
    rainy: "text-weather-rainy",
    stormy: "text-chart-5",
    snowy: "text-weather-cold",
  };
  return colors[condition] || "text-primary";
};
