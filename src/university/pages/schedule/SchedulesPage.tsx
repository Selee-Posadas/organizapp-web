import { useState, useMemo } from "react";
import { useSchedules } from "@/university/hooks/useSchedules";
import { useCareers } from "@/university/hooks/useCareers";
import { ScheduleGrid } from "./components/ScheduleGrid";
import CustomSpinner from "@/components/custom/CustomSpinner";
import type { Schedule } from "@/university/domain/entities/schedule.entity";
import type { Career } from "@/university/domain/entities/career.entity";
import { UniversityFilterPills } from "@/university/components/UniversityFilterPilss";
import { CustomHeader } from "@/components/custom/CustomHeader";

export const SchedulesPage = () => {
  const [selectedCareerId, setSelectedCareerId] = useState<string>("ALL");

  const { data: schedules = [], isLoading: loadingSchedules } = useSchedules();
  const { data: careers = [], isLoading: loadingCareers } = useCareers();

  const careerFilterOptions = useMemo(() => {
    return [
      { id: "ALL", label: "General", count: schedules.length },
      ...careers.map((c: Career) => ({
        id: c.id,
        label: c.name,
        count: schedules.filter((s: Schedule) => s.careerName === c.name).length,
      })),
    ];
  }, [careers, schedules]);


  const filteredSchedules = useMemo(() => {
    if (selectedCareerId === "ALL") return schedules;

    const career = careers.find((c: Career) => c.id === selectedCareerId);

    if (!career) return schedules;

    return schedules.filter((s: Schedule) => s.careerName === career.name);

  }, [schedules, selectedCareerId, careers]);



  if (loadingSchedules || loadingCareers) return <CustomSpinner />;

  return (
    <div className="p-6 space-y-8 bg-[var(--color-bg)] min-h-screen text-black">
      {/* Header */}
      {/* <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-8 border-black pb-6 bg-[var(--accent-secondary)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-1">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">
            Horarios
          </h1>
          <p className="text-xs font-bold uppercase mt-1 opacity-80">
            Organizador semanal de clases
          </p>
        </div>
      </header> */}
      <CustomHeader title="Horarios" description="Organizador semanal de clases" colorHeader="accent-secondary" colorButton="accent-mint" sizeButton={16} />

      {/* Filtro superior por carrera */}
      <UniversityFilterPills
        options={careerFilterOptions}
        selectedId={selectedCareerId}
        onSelect={setSelectedCareerId}
      />

      {/* VISTA DESKTOP: Matriz semanal modularizada */}
      <ScheduleGrid schedules={filteredSchedules} />

    </div>
  );
};