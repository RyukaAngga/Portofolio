"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface PerspectiveFlipCardProps {
  className?: string;
  front: React.ReactNode;
  back: React.ReactNode;
  h?: string;
  w?: string;
  flipped?: boolean;
}

/**
 * Card 14 - Perspective 3D Flip Card
 * Uses explicit inline 3D backface-visibility & rotateY(180deg) so front/back never mirror.
 */
export function PerspectiveFlipCard({
  className,
  front,
  back,
  h = "h-[500px]",
  w = "w-[360px]",
  flipped = false,
}: PerspectiveFlipCardProps) {
  return (
    <div
      className={cn("group/p-card", h, w, className)}
      style={{ perspective: "2000px" }}
    >
      <div
        className={cn(
          "relative h-full w-full rounded-lg transition-transform duration-700 [transform-style:preserve-3d] group-hover/p-card:[transform:rotateY(180deg)]",
          flipped && "[transform:rotateY(180deg)]",
        )}
      >
        {/* Front Face */}
        <div
          className="absolute inset-0 size-full overflow-hidden rounded-lg border border-[#171412]/12 bg-[#f6f4f0] text-[#171412]"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
          }}
        >
          {front}
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 size-full overflow-hidden rounded-lg border border-[#075BE8]/30 bg-[#171412] text-[#f6f4f0]"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {back}
        </div>
      </div>
    </div>
  );
}

export default PerspectiveFlipCard;
