import React from "react";

export const BADGE_COLOR_VARIANTS = {
  ACCENT_PRIMARY: "bg-[var(--accent-primary)]",
  ACCENT_SECONDARY: "bg-[var(--accent-secondary)]",
  ACCENT_TERTIARY: "bg-[var(--accent-tertiary)]",
  ACCENT_QUARTER: "bg-[var(--accent-quarter)]",
  ACCENT_FIFTH: "bg-[var(--accent-fifth)]",
  ACCENT_SIXTH: "bg-[var(--accent-sixth)]",
  ACCENT_SEVENTH: "bg-[var(--accent-seventh)]",
  ACCENT_EIGHTH: "bg-[var(--accent-eighth)]",
  ACCENT_NINTH: "bg-[var(--accent-ninth)]",
  ACCENT_TENTH: "bg-[var(--accent-tenth)]",
  ACCENT_ELEVENTH: "bg-[var(--accent-eleventh)]",
  ACCENT_TWELFTH: "bg-[var(--accent-twelfth)]",
  ACCENT_THIRTEENTH: "bg-[var(--accent-thirteenth)]",
  ACCENT_FOURTEENTH: "bg-[var(--accent-fourteenth)]",
  ACCENT_FIFTEENTH: "bg-[var(--accent-fifteenth)]",
  ACCENT_DANGER: "bg-[var(--accent-danger)]",
  ACCENT_MINT: "bg-[var(--accent-mint)]",
  ACCENT_SUCCESS: "bg-[var(--accent-success)]",
  ACCENT_WARNING: "bg-[var(--accent-warning)]",
  ACCENT_INFO: "bg-[var(--accent-info)]",
} as const;

export type ColorsVariantBadge = keyof typeof BADGE_COLOR_VARIANTS;

interface Props {
  label: string;
  bgColor: ColorsVariantBadge;
  className?: string;
  icon?: React.ReactNode;
}

export const CustomBadge: React.FC<Props> = ({
  label,
  bgColor,
  className = "",
  icon
}) => {
  const bgClass = BADGE_COLOR_VARIANTS[bgColor] ?? BADGE_COLOR_VARIANTS.ACCENT_PRIMARY;

  return (
    <span
      className={`px-2 py-0.5 uppercase font-black shrink-0 border-2 border-black text-[var(--color-text)] ${bgClass} ${className}`}
    >
      {icon} {label}
    </span>
  );
};