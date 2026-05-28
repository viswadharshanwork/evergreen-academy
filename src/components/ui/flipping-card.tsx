import React from "react";
import { cn } from "@/lib/utils";

interface FlippingCardProps {
  className?: string;
  height?: number;
  width?: number;
  frontContent?: React.ReactNode;
  backContent?: React.ReactNode;
}

export function FlippingCard({
  className,
  frontContent,
  backContent,
  height = 380,
  width = 320,
}: FlippingCardProps) {
  return (
    <div
      className="group/flipping-card [perspective:1000px] inline-block"
      style={
        {
          "--height": `${height}px`,
          "--width": `${width}px`,
        } as React.CSSProperties
      }
    >
      <div
        className={cn(
          "relative rounded-xl border border-neutral-200 bg-white shadow-lg transition-all duration-700 [transform-style:preserve-3d] group-hover/flipping-card:[transform:rotateY(180deg)]",
          "h-[var(--height)] w-[var(--width)]",
          className
        )}
      >
        <div className="absolute inset-0 h-full w-full rounded-[inherit] bg-white text-neutral-950 [backface-visibility:hidden] [transform:rotateY(0deg)]">
          <div className="h-full w-full overflow-hidden rounded-[inherit] [transform:translateZ(70px)_scale(.93)] [transform-style:preserve-3d]">
            {frontContent}
          </div>
        </div>
        <div className="absolute inset-0 h-full w-full rounded-[inherit] bg-white text-neutral-950 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="h-full w-full overflow-hidden rounded-[inherit] [transform:translateZ(70px)_scale(.93)] [transform-style:preserve-3d]">
            {backContent}
          </div>
        </div>
      </div>
    </div>
  );
}
