type Props = {
  temp: number;
  title: string;
  description: string;
};

export default function WeatherCard({ temp, title, description }: Props) {
  return (
    <div className="bg-panel-soft p-6 flex items-center gap-4">
      <p
        className="text-heading-4 font-light text-text shrink-0"
        aria-label={`${temp} degrees Celsius`}
      >
        {temp}°
      </p>

      <div>
        <p className="text-heading-6 font-semibold text-text">{title}</p>
        <p className="text-description text-text-muted">{description}</p>
      </div>
    </div>
  );
}
