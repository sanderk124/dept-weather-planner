import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Cloudy,
  Sun,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

const WEATHER_ICONS: Record<string, LucideIcon> = {
  thunderstorm: CloudLightning,
  hail: CloudHail,
  "heavy-rain": CloudRain,
  "light-rain": CloudDrizzle,
  "heavy-snow": CloudSnow,
  "light-snow": CloudSnow,
  overcast: Cloudy,
  cloudy: Cloud,
  "partly-cloudy": CloudSun,
  fog: CloudFog,
  clear: Sun,
  sunny: Sun,
};

type Props = { icon: string } & LucideProps;

export function WeatherIcon({ icon, ...props }: Props) {
  // Met noUncheckedIndexedAccess is dit LucideIcon | undefined → ?? vangt het
  const Icon = WEATHER_ICONS[icon] ?? Cloud;
  return <Icon {...props} />;
}