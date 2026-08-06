import React, { useState, useMemo } from "react";
import { Plus, BookOpen, Layers } from "lucide-react";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEnrollments } from "@/university/hooks/useEnrollments";

import CustomSpinner from "@/components/custom/CustomSpinner";
import { CustomHeader } from "@/components/custom/CustomHeader";
import { UniversityFilterPills } from "@/university/components/UniversityFilterPilss";
import { YearTabs } from "@/university/components/subject/YearTabs";
import { SubjectCard } from "@/university/components/subject/SubjectCard";
import { NewEnrollmentModal } from "./NewEnrollmentModal";
import { EditEnrollmentModal } from "./EditEnrollmentModal";
import { DeleteEnrollmentModal } from "./DeleteEnrollmentModal";
import { Button } from "@/components/ui/button";
import { SubjectDetailSheet } from "./components/SubjectDetailSheet";

export const SubjectsPage: React.FC = () => {
  const {
    openNewEnrollment,
    openDetailEnrollment,
    selectedCareerId,
    setSelectedCareerId,
  } = useUniversityStore();

  const [selectedYear, setSelectedYear] = useState<number>(1);

  const { data: enrollments = [], isLoading } = useEnrollments({
    withDetails: true,
  });


  const careerOptions = useMemo(() => {
    const uniqueCareers = Array.from(
      new Set(enrollments.map((e) => e.careerName))
    ).filter(Boolean);

    return [
      { id: "all", label: "Todas", count: enrollments.length },
      ...uniqueCareers.map((c) => ({
        id: c!,
        label: c!,
        count: enrollments.filter((e) => e.careerName === c).length,
      })),
    ];
  }, [enrollments]);


  const currentEnrollments = useMemo(() => {
    if (!selectedCareerId || selectedCareerId === "all") {
      return enrollments;
    }
    return enrollments.filter((e) => e.careerName === selectedCareerId);
  }, [enrollments, selectedCareerId]);

  const yearsAvailable = useMemo(() => {
    const years = Array.from(
      new Set(currentEnrollments.map((e) => e.academicYear))
    )
      .filter((y): y is number => typeof y === "number" && y > 0)
      .sort((a, b) => a - b);

    return years.length > 0 ? years : [1];
  }, [currentEnrollments]);

  const activeYear = yearsAvailable.includes(selectedYear)
    ? selectedYear
    : (yearsAvailable[0] ?? 1);


  const filteredSubjects = useMemo(() => {
    return currentEnrollments.filter((e) => e.academicYear === activeYear);
  }, [currentEnrollments, activeYear]);

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center items-center">
        <CustomSpinner />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">

      <CustomHeader
        title="Mis Materias"
        description="Gestioná tu cursada, estado de inscripciones y seguimiento académico"
        colorHeader="accent-primary"
        icon={<Plus className="w-5 h-5" />}
        buttonAction={openNewEnrollment}
        colorButton="accent-mint"
        sizeButton={12}
      />


      <section className="space-y-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-black" />
          <h2 className="text-xs font-black uppercase tracking-tight text-black opacity-80">
            Filtrar por Carrera / Curso
          </h2>
        </div>
        <UniversityFilterPills
          options={careerOptions}
          selectedId={selectedCareerId || "all"}
          onSelect={(id) => {
            setSelectedCareerId(id);
          }}
        />
      </section>


      <YearTabs
        years={yearsAvailable}
        selectedYear={activeYear}
        onSelect={setSelectedYear}
        className="mt-6"
      />


      <main className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 pb-16">
        {filteredSubjects.length > 0 ? (
          filteredSubjects.map((enroll) => (
            <SubjectCard
              key={enroll.id}
              enrollment={enroll}
              onClick={() => openDetailEnrollment(enroll.id)}
            />
          ))
        ) : (

          <div className="col-span-full border-4 border-black p-10 text-center bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black space-y-4">
            <div className="w-12 h-12 bg-amber-100 border-3 border-black mx-auto flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-black uppercase text-black">
                Sin materias en {activeYear}° Año
              </p>
              <p className="text-xs font-bold text-gray-500 italic">
                No tenés materias registradas o inscripciones cargadas para este nivel.
              </p>
            </div>
            <Button
              type="button"
              onClick={openNewEnrollment}
              className="mt-2 bg-[var(--accent-mint)] border-3 border-black font-black uppercase text-xs text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
            >
              + Inscribirme a una materia
            </Button>
          </div>
        )}
      </main>

      <NewEnrollmentModal />
      <EditEnrollmentModal />
      <DeleteEnrollmentModal />
      <SubjectDetailSheet />
    </div>
  );
};