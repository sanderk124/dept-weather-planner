"use client";

import { useEffect, useRef } from "react";
import { Activity } from "../schema/activity.scheme";
import ImageCarousel from "./ImageCarousel";

type Props = { activity: Activity; onClose: () => void };

function formatTempRange(min: number | null, max: number | null): string {
  if (min !== null && max !== null) return `between ${min}° and ${max}°`;
  if (min !== null) return `above ${min}°`;
  if (max !== null) return `below ${max}°`;
  return "in any weather";
}

export default function ActivityModal({ activity, onClose }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    containerRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className="bg-panel w-full max-w-2xl max-h-[90vh] overflow-y-auto outline-none"
      >
        <ImageCarousel
          images={activity.images}
          title={activity.title}
          onClose={onClose}
        />

        <div className="p-6 space-y-4">
          <h2 id="modal-title" className="text-heading-4 font-light text-text">
            {activity.title}
          </h2>

          <p className="bg-brand text-text-inverted text-label px-3 py-1 inline-block">
            You can do this event {formatTempRange(activity.minTemp, activity.maxTemp)}
          </p>

          <p className="text-description text-text leading-relaxed">
            {activity.description}
          </p>

          <button
            type="button"
            className="bg-grey-900 text-text-inverted text-description px-4 py-2"
          >
            View event
          </button>
        </div>
      </div>
    </div>
  );
}
