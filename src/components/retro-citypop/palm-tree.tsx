"use client";

import Image from "next/image";

interface PalmTreeProps {
  height?: number;
  flip?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Palm tree silhouettes extracted from the city pop reference image.
 * Uses the actual illustration art — two palms as a group.
 */
export function PalmTree({ height = 400, flip = false, className = "", style }: PalmTreeProps) {
  // Original image aspect ratio: 461x500
  const w = Math.round(height * (461 / 500));

  return (
    <div
      className={className}
      style={{
        ...style,
        width: w,
        height,
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      <Image
        src="portfolio/citypop/palms"
        alt=""
        width={w}
        height={height}
        className="object-contain"
        priority
      />
    </div>
  );
}
