import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun, Wind } from "lucide-react";

type Props = {
  description: string;
  size?: number;
  "aria-hidden"?: "true" | "false";
};

export function WeatherIcon({ description, size, ...props }: Props) {
  const d = description.toLowerCase();

  if (d.includes("thunder") || d.includes("storm")) return <CloudLightning size={size} {...props} />;
  if (d.includes("snow") || d.includes("sleet"))    return <CloudSnow size={size} {...props} />;
  if (d.includes("fog") || d.includes("mist"))      return <CloudFog size={size} {...props} />;
  if (d.includes("rain") || d.includes("drizzle") || d.includes("shower")) return <CloudRain size={size} {...props} />;
  if (d.includes("cloud") || d.includes("overcast")) return <Cloud size={size} {...props} />;
  if (d.includes("wind"))                            return <Wind size={size} {...props} />;

  return <Sun size={size} {...props} />;
}
