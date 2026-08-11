import { useState, useMemo } from "react";
import { useSchedules } from "@/university/hooks/useSchedules";
import { useCareers } from "@/university/hooks/useCareers";
import { useEnrollments } from "@/university/hooks/useEnrollments"; 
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
  
  // 2. Traemos las inscripciones del usuario
  const { data: enrollments = [], isLoading: loadingEnrollments } = useEnrollments();

  // 3. Obtenemos los IDs de las inscripciones que están en estado 'STUDYING' (o 'ENROLLED')
  const activeEnrollmentIds = useMemo(() => {
    return new Set(
      enrollments
        .filter((e) => e.status === "STUDYING" || e.status === "ENROLLED")
        .map((e) => e.id)
    );
  }, [enrollments]);

  // 4. Filtrar primero por materias cursando y luego por carrera seleccionada
  const filteredSchedules = useMemo(() => {
    // Si tenemos inscripciones cargadas, filtramos solo las que están cursando
    let result = schedules;
    if (enrollments.length > 0) {
      result = result.filter((s) => activeEnrollmentIds.has(s.enrollmentId));
    }

    if (selectedCareerId === "ALL") return result;

    const career = careers.find((c: Career) => c.id === selectedCareerId);

    if (!career) return result;

    return result.filter((s: Schedule) => s.careerName === career.name);
  }, [schedules, selectedCareerId, careers, enrollments, activeEnrollmentIds]);

  // 5. Ajustamos las pills de filtro por carrera para que cuenten sobre las materias cursando
  const careerFilterOptions = useMemo(() => {
    const studyingSchedules = enrollments.length > 0 
      ? schedules.filter((s) => activeEnrollmentIds.has(s.enrollmentId))
      : schedules;

    return [
      { id: "ALL", label: "General", count: studyingSchedules.length },
      ...careers.map((c: Career) => ({
        id: c.id,
        label: c.name,
        count: studyingSchedules.filter((s: Schedule) => s.careerName === c.name).length,
      })),
    ];
  }, [careers, schedules, enrollments, activeEnrollmentIds]);

  if (loadingSchedules || loadingCareers || loadingEnrollments) return <CustomSpinner />;

  return (
    <div className="p-6 space-y-8 bg-[var(--color-bg)] min-h-screen text-black">
      <CustomHeader 
        title="Horarios" 
        description="Organizador semanal de clases" 
        colorHeader="accent-secondary" 
        colorButton="accent-mint" 
        sizeButton={16} 
      />

      <UniversityFilterPills
        options={careerFilterOptions}
        selectedId={selectedCareerId}
        onSelect={setSelectedCareerId}
      />

      <ScheduleGrid schedules={filteredSchedules} />
    </div>
  );
};