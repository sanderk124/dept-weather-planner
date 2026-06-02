import { Activity } from "@/features/things-to-do/schema/activity.scheme";

export function isActivitySuitable(activity: Activity, temp: number): boolean {
    const minOk = activity.minTemp === null || temp >= activity.minTemp;
    const maxOk = activity.maxTemp === null || temp <= activity.maxTemp;
    return minOk && maxOk;

}