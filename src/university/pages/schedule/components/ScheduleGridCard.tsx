import type { Schedule } from "@/university/domain/entities/schedule.entity";

interface Props {
  schedule: Schedule;
  style: React.CSSProperties;
  onClick?: (schedule: Schedule) => void;
}

export const ScheduleGridCard = ({ schedule, style, onClick }: Props) => {
  return (
    <div
      onClick={() => onClick?.(schedule)}
      style={style}
      className={`absolute p-1.5 z-10 transition-all cursor-pointer group`}
    >
      <div
        className={`h-full border-2 border-black p-2 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 flex flex-col justify-between overflow-hidden text-black ${schedule.type === "THEORY"
            ? "bg-[var(--accent-mint)]"
            : "bg-[var(--accent-primary)]"
          }`}
      >
        <div>
          <span className="block text-[9px] font-black uppercase tracking-wider opacity-70 leading-none text-xs">
            {schedule.timeRange}
          </span>
          <h4 className="text-xs md:text-sm font-black uppercase leading-tight mt-1 line-clamp-2">
            {schedule.subjectName}
          </h4>
        </div>

        <div className="flex items-center justify-between text-[10px] font-bold mt-1">
          <span className="truncate">{schedule.location || "Virtual"}</span>
          <span className="px-1 bg-black text-white text-[8px] font-black uppercase text-xs">
            {schedule.type === "THEORY" ? "Teo" : "Prác"}
          </span>
        </div>
      </div>
    </div>
  );
};