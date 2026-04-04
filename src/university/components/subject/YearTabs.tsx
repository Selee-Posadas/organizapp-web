import { cn } from "@/lib/utils";

interface Props {
  years: number[];
  selectedYear: number;
  onSelect: (year: number) => void;
  className?: string;
}

export const YearTabs = ({ years, selectedYear, onSelect, className }: Props) => {
  return (
    <div className={cn("flex border-b-4 border-black overflow-x-auto", className)}>
      {years.map((year) => {
        const isSelected = selectedYear === year;
        
        return (
          <button
            key={year}
            onClick={() => onSelect(year)}
            className={cn(
              "px-6 py-3 border-t-4 border-l-4 border-r-4 border-black font-black uppercase text-sm transition-all relative -mb-1",
              isSelected 
                ? "bg-(--accent-secondary) text-black shadow-[4px_-4px_0px_0px_rgba(0,0,0,1)]"
                : "bg-white text-black hover:bg-gray-50 hover:shadow-none"
            )}
          >
            {year}° AÑO
            {isSelected && (
              <div className="absolute -bottom-1 left-0 right-0 h-2 bg-(--accent-secondary)" />
            )}
          </button>
        );
      })}
    </div>
  );
};