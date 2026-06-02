"use server";

import { ActivitiesSchema } from "../schema/activity.scheme";

export async function getThingsTodo() {
    const res = await fetch("https://dept-frontend-case.deptagency.com/api/get-things-to-do");

    if (!res.ok) throw new Error(`Failed to fetch things to do: ${res.status}`);

    const data = await res.json();

    const result = ActivitiesSchema.safeParse(data);

    if (!result.success) throw new Error(`Failed to parse things to do: ${result.error.message}`);

    return result.data;
}