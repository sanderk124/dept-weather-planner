"use client";

import { useState } from "react";
import { isActivitySuitable } from "@/lib/functions/isActivitySuitable";
import { Activity } from "../schema/activity.scheme";
import ActivityItem from "./ActivityItem";
import ActivityModal from "./ActivityModal";

type Props = { activities: Activity[]; temp: number };

export default function ActivityList({ activities, temp }: Props) {
  const [selected, setSelected] = useState<Activity | null>(null);

  const suitable = activities.filter((a) => isActivitySuitable(a, temp));
  const unsuitable = activities.filter((a) => !isActivitySuitable(a, temp));

  return (
    <>
      <div className="flex flex-col gap-8">
        <section aria-labelledby="suitable-title">
          <h2 id="suitable-title" className="text-heading-6 font-semibold text-text mb-4">
            Some things you could do:
          </h2>
          <ul className="space-y-4">
            {suitable.map((a) => (
              <ActivityItem key={a.id} activity={a} onClick={() => setSelected(a)} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="unsuitable-title">
          <h2 id="unsuitable-title" className="text-heading-6 font-semibold text-text mb-4">
            Some things you should not do:
          </h2>
          <ul className="space-y-4">
            {unsuitable.map((a) => (
              <ActivityItem key={a.id} activity={a} onClick={() => setSelected(a)} />
            ))}
          </ul>
        </section>
      </div>

      {selected && (
        <ActivityModal activity={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
