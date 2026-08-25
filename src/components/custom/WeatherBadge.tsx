import { useWeather } from '@/hooks/useWeather';
import { Sun, Cloud, CloudRain, CloudLightning, Loader2 } from 'lucide-react';

export const WeatherBadge = () => {
  const { data, isLoading, isError } = useWeather();

  if (isLoading) {
    return (
      <div className="mt-2 bg-cyan-200 border-2 border-black px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center">
        <Loader2 className="w-4 h-4 text-black animate-spin" />
      </div>
    );
  }

  if (isError || !data) return null; 

  const temp = Math.round(data.current_weather.temperature);
  const code = data.current_weather.weathercode;
  let Icon = Sun;
  let text = 'Soleado';

  if (code >= 1 && code <= 3) {
    Icon = Cloud;
    text = 'Nublado';
  } else if (code >= 51 && code <= 67) {
    Icon = CloudRain;
    text = 'Lluvia';
  } else if (code >= 95) {
    Icon = CloudLightning;
    text = 'Tormenta';
  }

  return (
    <div className="mt-2 bg-cyan-200 border-2 border-black px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] inline-flex items-center gap-2">
      <Icon size={16} className="text-black" />
      <span className="text-sm font-bold text-gray-800">
        {temp}°C <span className="hidden sm:inline">- {text}</span>
      </span>
    </div>
  );
};