import React from "react";
import { useNavigate } from "react-router";
import { GraduationCap, Clock, MapPin, ArrowRight, Plus } from "lucide-react";
import { useTodaySchedules } from "@/university/hooks/useSchedules";
import CustomSpinner from "@/components/custom/CustomSpinner";

export const TodaySchedulesWidget: React.FC = () => {
  const { data: todayClasses = [], isLoading } = useTodaySchedules();
  const navigate = useNavigate();

  return (
    <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col h-full">
      {/* HEADER */}
      <div className="border-b-4 border-black p-4 bg-purple-200 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-black" />
          <h2 className="font-black uppercase text-md text-black">Clases de Hoy</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => navigate("/university/schedules")}
            className="p-1 bg-[var(--accent-mint)] border-2 border-black hover:bg-emerald-300 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Agregar Horario"
          >
            <Plus className="w-4 h-4 text-black stroke-[3]" />
          </button>
          <button
            onClick={() => navigate("/university/schedules")}
            className="p-1 bg-white border-2 border-black hover:bg-amber-100 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            title="Ver grilla completa"
          >
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </div>

      {/* LISTA DE CLASES DEL DÍA */}
      <div className="p-4 flex-1 flex flex-col gap-3 overflow-y-auto max-h-[320px]">
        {isLoading ? (
          <div className="py-8 flex justify-center">
            <CustomSpinner />
          </div>
        ) : todayClasses.length > 0 ? (
          todayClasses.map((item) => (
            <div
              key={item.id}
              className={`border-2 border-black p-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center ${
                item.type === "THEORY" ? "bg-[var(--accent-mint)]" : "bg-[var(--accent-primary)]"
              }`}
            >
              <div className="space-y-1">
                <p className="font-black text-xs uppercase text-black">{item.subjectName}</p>
                <div className="flex items-center gap-3 text-[10px] font-bold text-black opacity-80">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.startTime} - {item.endTime}
                  </span>
                  {item.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>

              <span className="bg-white border border-black text-[9px] font-black uppercase px-1.5 py-0.5 text-black shrink-0">
                {item.type === "THEORY" ? "Teoría" : "Práctica"}
              </span>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center opacity-60">
            <GraduationCap className="w-8 h-8 mb-2 text-black" />
            <p className="text-xs font-black uppercase text-black">¡Hoy no cursás!</p>
            <p className="text-[10px] font-bold text-black">Aprovechá para repasar o descansar</p>
          </div>
        )}
      </div>
    </div>
  );
};