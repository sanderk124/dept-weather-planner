"use client";

import { useState } from "react";
import { description1, description2 } from "../constants/read-me";

export default function ReadMoreCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="text-description leading-relaxed text-grey-300">
      <p>{description1}</p>

      {expanded && (
        <p id="read-more-extra" className="mt-4">
          {description2}
        </p>
      )}

      <button
        type="button"
        className="mt-4 block text-description font-medium underline"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-controls="read-more-extra"
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </div>
  );
}
