"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  images: string[];
  title: string;
  onClose: () => void;
};

export default function ImageCarousel({ images, title, onClose }: Props) {
  const [index, setIndex] = useState(0);

  return (
    <div className="relative">
      <Image
        src={images[index]}
        alt={`${title} — ${index + 1} of ${images.length}`}
        aria-hidden="true"
        className="w-full h-64 object-cover block"
        width={1000}
        height={1000}
      />

      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="absolute top-3 right-3 bg-panel text-text w-8 h-8 text-lg leading-none"
      >
        ×
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            aria-label="Previous image"
            disabled={index === 0}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-panel text-text w-8 h-8 text-lg leading-none disabled:opacity-40"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(images.length - 1, i + 1))}
            aria-label="Next image"
            disabled={index === images.length - 1}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-panel text-text w-8 h-8 text-lg leading-none disabled:opacity-40"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}
