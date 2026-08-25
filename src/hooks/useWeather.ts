import { useQuery } from '@tanstack/react-query';

export const useWeather = () => {
  return useQuery({
    queryKey: ['weather', 'cordoba'],
    queryFn: async () => {
      const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-31.4135&longitude=-64.1811&current_weather=true');
      if (!res.ok) throw new Error('Error al obtener el clima');
      return res.json();
    },
    refetchInterval: 1000 * 60 * 30, 
  });
};