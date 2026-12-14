import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#101D32]";
  const subColor = variant === "light" ? "text-white/75" : "text-[#657386]";
  const strokeMain = variant === "light" ? "#FFFFFF" : "#101D32";
  const strokeAccent = "#3979C9";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Geometric hexagonal interlocking architectural mark */}
        <polygon
          points="18,2 32,10 32,26 18,34 4,26 4,10"
          stroke={strokeMain}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M10 13.5L14.5 22.5L18 15.5L21.5 22.5L26 13.5"
          stroke={strokeAccent}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 2V9M32 10L26 13.5M4 10L10 13.5"
          stroke={strokeMain}
          strokeWidth="1.25"
          strokeOpacity="0.45"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-[15px] tracking-[0.14em] uppercase ${textColor}`}>
          <strong className="font-bold">WGM</strong>{" "}
          <span className="font-normal opacity-90">GROUP</span>
        </span>
        <span className={`text-[9px] tracking-[0.22em] uppercase mt-1 ${subColor}`}>
          Enterprise Concept
        </span>
      </span>
    </span>
  );
}
