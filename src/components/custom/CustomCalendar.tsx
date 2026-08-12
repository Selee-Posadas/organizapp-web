import { cn } from "@/lib/utils";
import { useState } from "react";
import { useNavigate } from "react-router";

interface Props {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    events?: any[];
    navigateRoute: string;
}

export const CustomCalendar = ({
    events = [],
    navigateRoute
}: Props) => {
    const navigate = useNavigate();
    const daysOfWeek = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];
    const [currentDate, setCurrentDate] = useState(new Date());
    const now = new Date();
    const isCurrentMonthAndYear =
        now.getMonth() === currentDate.getMonth() &&
        now.getFullYear() === currentDate.getFullYear();
    const realToday = isCurrentMonthAndYear ? now.getDate() : null;

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();


    const monthName = currentDate.toLocaleDateString("es-AR", { month: "long", timeZone: 'UTC' });

    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    const calendarDays = Array.from({ length: 42 }, (_, i) => {
        const dayNumber = i - startingDay + 1;
        return dayNumber > 0 && dayNumber <= daysInMonth ? dayNumber : null;
    });


    const handlePrevMonth = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    };

    const handleNextMonth = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    };

    const handleResetToToday = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentDate(new Date());
    };

    const getEventsForDay = (day: number) => {
        return events.filter(ev => {
            const evDate = new Date(ev.date);
            return (
                (evDate.getUTCDate() === day) &&
                (evDate.getUTCMonth() === currentMonth) &&
                (evDate.getUTCFullYear() === currentYear)
            );
        });
    };

    const currentMonthEventsCount = events.filter(
        event => {
            const eventDate = new Date(event.date);
            return (
                eventDate.getMonth() === currentMonth &&
                eventDate.getFullYear() === currentYear
            );
        }
    ).length;

    return (
        <div className="bg-surface border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col h-fit text-black">

            <div
                onClick={() => navigate(navigateRoute)}
                className="p-3 border-b-4 border-black bg-(--accent-primary) flex justify-between items-center cursor-pointer hover:opacity-95 transition-opacity"
            >
                <div className="flex items-center gap-2">
                    <h3 className="font-black uppercase text-xs italic">
                        {monthName} {currentYear}
                    </h3>
                    {!isCurrentMonthAndYear && (
                        <button
                            onClick={handleResetToToday}
                            className="text-[8px] font-black uppercase bg-white border border-black px-1 hover:bg-black hover:text-white transition-colors"
                            title="Volver a hoy"
                        >
                            Hoy
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-1">
                    <button
                        onClick={handlePrevMonth}
                        className="w-6 h-6 flex items-center justify-center font-black text-xs bg-white border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
                        title="Mes anterior"
                    >
                        ◀
                    </button>
                    <button
                        onClick={handleNextMonth}
                        className="w-6 h-6 flex items-center justify-center font-black text-xs bg-white border-2 border-black hover:bg-black hover:text-white transition-colors shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
                        title="Mes siguiente"
                    >
                        ▶
                    </button>
                </div>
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
                        const isToday = day === realToday;
                        const hasEvent = dayEvents.length > 0;

                        return (
                            <div
                                key={index}
                                onClick={() => navigate(navigateRoute)}
                                className={cn(
                                    "h-8 flex items-center justify-center text-xs font-black border-2 border-transparent transition-all relative cursor-pointer",
                                    isToday && "bg-(--accent-mint) border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
                                    hasEvent && !isToday && "bg-(--accent-tertiary) border-black border-dashed",
                                    !isToday && !hasEvent && "hover:border-black hover:bg-gray-100"
                                )}
                                title={hasEvent ? dayEvents.map(e => `${e.title}: ${e.description}`).join(" | ") : undefined}
                            >
                                {day}
                                {hasEvent && !isToday && (
                                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-black rounded-full" />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div
                onClick={() => navigate(navigateRoute)}
                className="p-2 bg-gray-50 border-t-2 border-black border-dashed text-[9px] font-black uppercase flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
            >
                <span>
                    {currentMonthEventsCount > 0
                        ? `Eventos este mes: ${currentMonthEventsCount}`
                        : "Sin eventos este mes"}
                </span>
                <span className="underline">Ver todos</span>
            </div>
        </div>
    );
};