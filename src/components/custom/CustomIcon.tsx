import React from "react";
import * as LucideIcons from "lucide-react";
import { Tag } from "lucide-react";

interface CustomIconProps {
  iconName?: string | null;
  className?: string;
}

export const CustomIcon: React.FC<CustomIconProps> = ({
  iconName,
  className = "w-6 h-6 stroke-[2.5]",
}) => {
  if (!iconName) return <Tag className={className} />;

  const IconComponent = (
    LucideIcons as unknown as Record<string, React.FC<{ className?: string }>>
  )[iconName];

  return IconComponent ? (
    <IconComponent className={className} />
  ) : (
    <Tag className={className} />
  );
};