import React, { useState, useMemo } from "react";
import { Plus, BookOpen } from "lucide-react";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEnrollments } from "@/university/hooks/useEnrollments";

import CustomSpinner from "@/components/custom/CustomSpinner";
import { CustomHeader } from "@/components/custom/CustomHeader";
import { YearTabs } from "@/university/components/subject/YearTabs";
import { SubjectCard } from "@/university/components/subject/SubjectCard";

import { DeleteEnrollmentModal } from "./DeleteEnrollmentModal";
import { SubjectDetailSheet } from "./components/SubjectDetailSheet";
import { Button } from "@/components/ui/button";
import { CustomFilter } from "@/components/custom/CustomFilter";
import { SubjectEnrollModal } from "./components/SubjectEnrollModal";

export const SubjectsPage: React.FC = () => {
  const {
    openNewEnrollment,
    openDetailEnrollment,
    selectedCareerId,
    setSelectedCareerId,
  } = useUniversityStore();

  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [selectedAcademicYear, setSelectedAcademicYear] = useState<string>("all");

  const { data: enrollments = [], isLoading } = useEnrollments({
    withDetails: true,
  });

  const careerOptions = useMemo(() => {
    const uniqueCareers = Array.from(new Set(enrollments.map((e) => e.careerName))).filter(Boolean);
    return [
      { id: "all", label: "Todas", count: enrollments.length },
      ...uniqueCareers.map((c) => ({
        id: c!,
        label: c!,
        count: enrollments.filter((e) => e.careerName === c).length,
      })),
    ];
  }, [enrollments]);

  const selectOptions = () => {
    const filterYears = Array.from(new Set(enrollments.map((e) => e.academicYear))).filter(Boolean)
    return [
      { value: "all", label: "Todas"},
      ...filterYears.map((year) => ({ value: year.toString(), label: `Ciclo ${year}`})),
    ]
  }


  const currentEnrollments = useMemo(() => {
    return enrollments.filter((e) => {
      const matchCareer = selectedCareerId === "all" || !selectedCareerId ? true : e.careerName === selectedCareerId;
      const matchYear = selectedAcademicYear === "all" ? true : e.academicYear?.toString() === selectedAcademicYear;
      return matchCareer && matchYear;
    });
  }, [enrollments, selectedCareerId, selectedAcademicYear]);

  const levelsAvailable = useMemo(() => {
    const levels = Array.from(new Set(currentEnrollments.map((e) => e.subjectLevel || 1)))
      .sort((a, b) => a - b);
    return levels.length > 0 ? levels : [1];
  }, [currentEnrollments]);

  const activeLevel = levelsAvailable.includes(selectedLevel) ? selectedLevel : levelsAvailable[0] || 1;

  const filteredSubjects = useMemo(() => {
    return currentEnrollments.filter((e) => (e.subjectLevel || 1) === activeLevel);
  }, [currentEnrollments, activeLevel]);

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
        description="Gestioná tu cursada organizadas por año de la carrera."
        colorHeader="accent-primary"
        icon={<Plus className="w-5 h-5" />}
        buttonAction={openNewEnrollment}
        colorButton="accent-mint"
        sizeButton={12}
      />

      <CustomFilter
        pillsLabel="Filtrar por Carrera:"
        pillOptions={careerOptions}
        selectedPill={selectedCareerId || "all"}
        onPillSelect={setSelectedCareerId}

        selectLabel="Cursada en:"
        selectOptions={selectOptions()}
        selectedSelectValue={selectedAcademicYear}
        onSelectChange={(value) => setSelectedAcademicYear(value)}
      />

      <YearTabs
        years={levelsAvailable}
        selectedYear={activeLevel}
        onSelect={setSelectedLevel}
        className="mt-8 mb-1"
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
                Sin materias en {activeLevel}° Año
              </p>
              <p className="text-xs font-bold text-gray-500 italic">
                No tenés inscripciones en este nivel curricular.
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

      <SubjectEnrollModal />
      <DeleteEnrollmentModal />
      <SubjectDetailSheet />
    </div>
  );
};