import { ActivitiesSchema } from "../schema/activity.scheme";

export async function getActivities() {
  const res = await fetch(
    "https://dept-frontend-case.deptagency.com/api/get-things-to-do",
    { next: { revalidate: 1800 } }
  );

  if (!res.ok) throw new Error(`Failed to fetch things to do: ${res.status}`);

  const data = await res.json();
  const result = ActivitiesSchema.safeParse(data);

  if (!result.success) {
    throw new Error(
      `Things-to-do API response no longer matches schema: ${result.error.message}`
    );
  }

  return result.data;
}