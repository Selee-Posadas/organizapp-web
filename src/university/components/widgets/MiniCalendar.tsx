import { cn } from "@/lib/utils";
import { AcademicEvaluation } from "../../domain/entities/academic-evaluation.entity";

interface Props {
  evaluations: AcademicEvaluation[];
}

export const MiniCalendar = ({ evaluations }: Props) => {
  const daysOfWeek = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];
  const now = new Date();
  const currentDay = now.getDate();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const monthName = now.toLocaleDateString("es-AR", { month: "long" });

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const calendarDays = Array.from({ length: 42 }, (_, i) => {
    const dayNumber = i - startingDay + 1;
    return dayNumber > 0 && dayNumber <= daysInMonth ? dayNumber : null;
  });

  const getEventsForDay = (day: number) => {
    return evaluations.filter(ev => {
      const evDate = new Date(ev.date);
      return evDate.getDate() === day && 
             evDate.getMonth() === currentMonth && 
             evDate.getFullYear() === currentYear;
    });
  };

  return (
    <div className="bg-surface border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col h-full text-black">
      <div className="p-3 border-b-4 border-black bg-(--accent-primary) flex justify-between items-center">
        <h3 className="font-black uppercase text-xs italic">{monthName} {currentYear}</h3>
      </div>

      <div className="p-3 bg-white flex-1">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {daysOfWeek.map(day => (
            <div key={day} className="text-center text-[10px] font-black uppercase opacity-40">{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, index) => {
            if (day === null) return <div key={index} />;
            
            const dayEvents = getEventsForDay(day);
            const isToday = day === currentDay;
            const hasEvent = dayEvents.length > 0;

            return (
              <div
                key={index}
                className={cn(
                  "h-8 flex items-center justify-center text-xs font-black border-2 border-transparent transition-all relative",
                  isToday && "bg-(--accent-mint) border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
                  hasEvent && !isToday && "bg-(--accent-tertiary) border-black border-dashed cursor-help",
                  !isToday && !hasEvent && "hover:border-black hover:bg-gray-100 cursor-pointer"
                )}
                title={hasEvent ? dayEvents.map(e => e.subjectName).join(", ") : undefined}
              >
                {day}
                {hasEvent && !isToday && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-black rounded-full" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-2 bg-gray-50 border-t-2 border-black border-dashed text-[9px] font-black uppercase">
        {evaluations.length > 0 
          ? `Eventos este mes: ${evaluations.length}`
          : "Sin eventos próximos"}
      </div>
    </div>
  );
};