import React, { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { useCareers } from "@/university/hooks/useCareers";
import { Career, type StudyType } from "@/university/domain/entities/career.entity";

import CustomSpinner from "@/components/custom/CustomSpinner";
import { CustomHeader } from "@/components/custom/CustomHeader";
import { UniversityFilterPills } from "@/university/components/UniversityFilterPilss";
import { CareerCard } from "./components/CareerCard";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { CareerDetailSheet } from "./components/CareerDetailSheet";
import { DeleteCareerModal } from "@/university/components/career/DeleteCareerModal";
import { NewCareerModal } from "@/university/components/career/NewCareerModal";


const TYPE_LABELS: Record<StudyType, string> = {
  CAREER: "Carreras",
  COURSE: "Cursos",
  WORKSHOP: "Talleres",
  OTHER: "Otros",
};

export const CareersPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>("ALL");

  const { data: careers = [], isLoading } = useCareers();
  const { openNewCareer, openEditCareer, openDeleteCareer, openDetailCareer } = useUniversityStore();

  const optionsPills = useMemo(() => {
    const uniqueTypes = Array.from(new Set(careers.map((c: Career) => c.type))) as StudyType[];

    return [
      { id: "ALL", label: "TODOS", count: careers.length },
      ...uniqueTypes.map((type) => {
        const count = careers.filter((c: Career) => c.type === type).length;
        return {
          id: type,
          label: TYPE_LABELS[type] || type,
          count,
        };
      }),
    ];
  }, [careers]);

  const filteredCareers = useMemo(() => {
    if (!selectedType || selectedType === "ALL") return careers;
    return careers.filter((c: Career) => c.type === selectedType);
  }, [careers, selectedType]);

  const handleEditCareer = (career: Career) => {
    openEditCareer(career.id);
  }

  const handleOpenDetailCareer = (career: Career) => {
    openDetailCareer(career.id);
  }

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center items-center">
        <CustomSpinner />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-black min-h-screen">
      <CustomHeader
        title="Carreras"
        description="Administrá tus frentes de estudio, cursos y certificaciones"
        colorHeader="accent-secondary"
        icon={<Plus className="w-5 h-5" />}
        buttonAction={openNewCareer}
        colorButton="accent-primary"
        sizeButton={12}
      />

      <UniversityFilterPills
        options={optionsPills}
        selectedId={selectedType}
        onSelect={setSelectedType}
      />

      {filteredCareers.length > 0 ? (
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map((career: Career) => (
            <CareerCard key={career.id} career={career} onEdit={handleEditCareer } onDelete={openDeleteCareer} onClick={handleOpenDetailCareer} />
          ))}
        </main>
      ) : (
        <div className="bg-surface border-4 border-black p-12 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-base font-black uppercase text-black/60 italic">
            No se encontraron carreras con el filtro seleccionado
          </p>
          <button
            type="button"
            onClick={() => setSelectedType("ALL")}
            className="mt-4 px-4 py-2 bg-white border-2 border-black font-black uppercase text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Ver Todas
          </button>
        </div>
      )}
      <NewCareerModal />
      <DeleteCareerModal />
      <CareerDetailSheet />
    </div>
  );
};