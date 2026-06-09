import { Activity } from "../schema/activity.scheme";
import Image from "next/image";

type Props = { activity: Activity; onClick: () => void };

export default function ActivityItem({ activity, onClick }: Props) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-haspopup="dialog"
        className="flex items-start gap-4 w-full text-left"
      >
        <Image
          src={activity.mainImageUrl}
          alt=""
          aria-hidden="true"
          className="h-20 w-32 object-cover shrink-0"
          width={120}
          height={80}
        />
        <div>
          <p className="text-heading-6 font-semibold text-text">{activity.title}</p>
          <p className="text-description text-text-muted">{activity.shortDescription}</p>
        </div>
      </button>
    </li>
  );
}
