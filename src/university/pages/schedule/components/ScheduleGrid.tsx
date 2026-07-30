import type { Schedule } from "@/university/domain/entities/schedule.entity";
import { WEEK_DAYS } from "@/utils/helpers/days.helper";
import { calculateCardPosition, generateTimeBlocks } from "@/utils/helpers/time.helper";
import { useMemo } from "react";
import { ScheduleGridCard } from "./ScheduleGridCard";

interface Props {
    schedules: Schedule[];
    startHour?: number;
    endHour?: number;
    onClassClick?: (schedule: Schedule) => void;
}

const HOUR_HEIGHT = 80;
const HEADER_HEIGHT = 48;

export const ScheduleGrid = ({
    schedules,
    startHour = 8,
    endHour = 23,
    onClassClick,
}: Props) => {
    const timeBlocks = useMemo(
        () => generateTimeBlocks({ startHour, endHour, stepHours: 1 }),
        [startHour, endHour]
    );
    const displayDays = useMemo(
        () => WEEK_DAYS.filter((d) => d.dayOfWeek <= 7),
        []
    );

    return (
        <div className="flex sm:scroll-horizontal w-200 overflow-x-auto md:w-auto" >
            <div className="xs:w-12 sm:w-12 md:w-20 lg:w-20 border-r-2 border-black bg-[var(--accent-quarter)] flex-shrink-0">
                <div
                    style={{ height: `${HEADER_HEIGHT}px` }}
                    className="border-b-2 border-black p-2 text-center font-black uppercase text-xs flex items-center justify-center"
                >
                    Hora
                </div>

                {/* Celdas de Hora */}
                {timeBlocks.map((time) => (
                    <div
                        key={time}
                        style={{ height: `${HOUR_HEIGHT}px` }}
                        className="border-b-2 border-dashed border-gray-300 p-2 text-center text-xs font-black text-gray-400 flex items-center justify-center"
                    >
                        {time}
                    </div>
                ))}
            </div>

            {/* Columnas de los Días */}
            <div className="flex-1 relative">
                {/* Header de Días */}
                <div
                    style={{ height: `${HEADER_HEIGHT}px` }}
                    className="grid grid-cols-7 border-b-2 border-black bg-[var(--accent-quarter)]"
                >
                    {displayDays.map((day) => (
                        <div
                            key={day.dayOfWeek}
                            className="border-r-2 border-black last:border-r-0 p-2 text-center font-black uppercase text-xs flex items-center justify-center"
                        >
                            {day.short}
                        </div>
                    ))}
                </div>

                {/* Celdas del Canvas (Líneas divisorias de fondo) */}
                <div className="relative">
                    {timeBlocks.map((time) => (
                        <div
                            key={time}
                            style={{ height: `${HOUR_HEIGHT}px` }}
                            className="grid grid-cols-7 border-b-2 border-dashed border-gray-200"
                        >
                            {displayDays.map((day) => (
                                <div
                                    key={day.dayOfWeek}
                                    className="border-r-2 border-gray-100 last:border-r-0"
                                />
                            ))}
                        </div>
                    ))}

                    {/* 2. CAPA OVERLAY / FLOTANTE DE CARDS */}
                    <div className="absolute inset-0">
                        {schedules.map((schedule) => {
                            // Solo dibujamos si cae entre Lunes y Sábado
                            if (schedule.dayOfWeek > 6) return null;

                            const positionStyle = calculateCardPosition(
                                schedule.startTime,
                                schedule.endTime,
                                schedule.dayOfWeek,
                                startHour,
                                HOUR_HEIGHT,
                                0 // 0 porque estamos adentro del div relativo post-header
                            );

                            return (
                                <ScheduleGridCard
                                    key={schedule.id}
                                    schedule={schedule}
                                    style={positionStyle}
                                    onClick={onClassClick}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>

        </div>
    );
};