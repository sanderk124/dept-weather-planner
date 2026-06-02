export function formatDate(iso: string): string {
  const date = new Date(iso);
  const weekday = date.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
  const d = date.getUTCDate();
  const suffix = d >= 11 && d <= 13 ? "th" : (["th", "st", "nd", "rd"][d % 10] ?? "th");
  const month = date.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
  return `${weekday} ${d}${suffix} ${month}`;
}
