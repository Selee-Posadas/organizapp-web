import { cn } from "@/lib/utils";

interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface Props {
  options: FilterOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export const UniversityFilterPills = ({ options, selectedId, onSelect, className }: Props) => {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {options.map((option) => {
        const isSelected = selectedId === option.id;
        
        return (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className={cn(
              "px-4 py-2 border-2 border-black font-black uppercase text-xs transition-all",
              "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none rounded-xl",
              isSelected 
                ? "bg-(--accent-mint) text-black"
                : "bg-surface text-(--color-text)"
            )}
          >
            {option.label}
            {option.count !== undefined && (
              <span className="ml-2 px-1 bg-black text-white text-[10px]">
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};