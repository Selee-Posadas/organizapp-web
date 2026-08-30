import { useState, useMemo } from "react";
import { useSearchParams } from "react-router";
import { Plus, Filter, Search } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { CustomFilter } from "@/components/custom/CustomFilter";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEvaluations } from "@/university/hooks/useEvaluations";
import { useCareers } from "@/university/hooks/useCareers";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import type { Career } from "@/university/domain/entities/career.entity";
import { EvaluationCard } from "./components/EvaluationCard";
import { EvaluationModal } from "./components/EvaluationModal";
import { DeleteEvaluationModal } from "./components/DeleteEvaluationModal";
import { EvaluationDetailSheet } from "./components/EvaluationDetailSheet";

export const EvaluationsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openNewEvaluation, openDeleteEvaluation, openDetailEvaluation } = useUniversityStore();

  const currentType = searchParams.get("type") || "ALL";
  const currentStatus = searchParams.get("status") || "ALL";
  const currentName = searchParams.get("name") || "";
  const currentCareerId = searchParams.get("careerId") || "ALL";
  const currentEnrollmentId = searchParams.get("enrollmentId") || "all";

  const [searchTerm, setSearchTerm] = useState(currentName);

  const { data: careers = [] } = useCareers();
  const { data: enrollments = [] } = useEnrollments();

  const { data, isLoading } = useEvaluations();

  const evaluations = data;

  const subjectsSelectOptions = useMemo(() => {
    let filteredEnrollments = enrollments;
    if (currentCareerId !== "ALL" && currentCareerId !== "all") {
      const career = careers.find((c: Career) => c.id === currentCareerId);
      filteredEnrollments = career 
        ? enrollments.filter((e) => e.careerName === career.name)
        : [];
    }
    return filteredEnrollments.map((e) => ({
      value: e.id,
      label: e.subjectName || "Materia",
    }));
  }, [enrollments, careers, currentCareerId]);

  const filteredEvaluations = useMemo(() => {
    if (!searchTerm) return evaluations;
    const lowerTerm = searchTerm.toLowerCase();
    return evaluations.filter(
      (ev) =>
        ev.subjectName?.toLowerCase().includes(lowerTerm) ||
        ev.topics?.toLowerCase().includes(lowerTerm)
    );
  }, [evaluations, searchTerm]);

  const handleFilterChange = (key: string, value: string) => {
    if (value === "ALL" || value === "all" || value === "") {
      searchParams.delete(key);
    } else {
      searchParams.set(key, value);
    }
    setSearchParams(searchParams);
  };

  const handleSelectCareer = (careerId: string) => {
    searchParams.set("careerId", careerId);
    searchParams.delete("enrollmentId");
    setSearchParams(searchParams);
  };

  const handleResetAllFilters = () => {
    setSearchParams(new URLSearchParams());
    setSearchTerm("");
  };

  const hasActiveFilters = 
    currentCareerId !== "ALL" || 
    currentEnrollmentId !== "all" || 
    currentType !== "ALL" || 
    currentStatus !== "ALL" || 
    searchTerm !== "";

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">
      <CustomHeader
        title="Fechas Importantes"
        description="Gestioná tus exámenes parciales, finales y entregas de trabajos prácticos."
        colorHeader="accent-primary"
        icon={<Plus className="w-5 h-5" />}
        buttonAction={openNewEvaluation}
        colorButton="accent-mint"
        sizeButton={12}
      />

      <div className="space-y-6">
        
        <CustomFilter
          searchPlaceholder="Buscar por materia o tema..."
          searchIcon={Search}
          searchValue={searchTerm}
          onSearchChange={(value) => {
            setSearchTerm(value);
            handleFilterChange("name", value);
          }}
          pillsLabel="1. Carrera:"
          selectedPill={currentCareerId}
          onPillSelect={handleSelectCareer}
          pillOptions={[
            { id: "ALL", label: "🎓 Todas las Carreras" },
            ...careers.map((c: Career) => ({ id: c.id, label: c.name })),
          ]}
          selectLabel="2. Materia:"
          selectedSelectValue={currentEnrollmentId}
          onSelectChange={(val) => handleFilterChange("enrollmentId", val)}
          selectOptions={[
            { value: "all", label: "📚 Todas las Materias" },
            ...subjectsSelectOptions,
          ]}
          hasSecondSelect={true}
          secondSelectLabel="3. Tipo:"
          selectedSecondSelectValue={currentType}
          onSecondSelectChange={(val) => handleFilterChange("type", val)}
          secondSelectOptions={[
            { value: "ALL", label: "⚡ Cualquier Tipo" },
            { value: "PARTIAL", label: "Parciales" },
            { value: "FINAL", label: "Finales" },
            { value: "TP", label: "Trabajos Prácticos" },
            { value: "PROJECT", label: "Proyectos" },
            { value: "CHALLENGE", label: "Desafíos" },
          ]}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-3 border-t-2 border-dashed border-black/10">
            <div className="flex items-center gap-2">
              <label htmlFor="status-filter" className="text-xs font-black uppercase text-black">
                Estado:
              </label>
              <select
                id="status-filter"
                value={currentStatus}
                onChange={(e) => handleFilterChange("status", e.target.value)}
                className="border-3 border-black p-1.5 font-bold text-xs uppercase bg-sky-50 outline-none cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
              >
                <option value="ALL">Cualquier Estado</option>
                <option value="PENDING">⏳ Pendientes</option>
                <option value="PASSED">✅ Aprobados</option>
                <option value="FAILED">❌ Desaprobados</option>
              </select>
            </div>
            
            {hasActiveFilters && (
              <button
                onClick={handleResetAllFilters}
                className="text-xs font-black uppercase px-3 py-1.5 bg-white hover:bg-[var(--accent-quarter)] border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
              >
                Limpiar Filtros
              </button>
            )}
          </div>
        </CustomFilter>

        {/* 📋 GRILLA DE EVALUACIONES */}
        {isLoading ? (
          <div className="py-20 flex justify-center"><CustomSpinner /></div>
        ) : filteredEvaluations.length === 0 ? (
          <div className="border-4 border-black p-8 bg-white text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-lg mx-auto mt-10">
            <div className="w-12 h-12 bg-amber-100 border-3 border-black mx-auto flex items-center justify-center mb-4">
              <Filter className="w-6 h-6 text-black" />
            </div>
            <p className="font-black uppercase text-xl text-black">Sin resultados</p>
            <p className="text-xs font-bold mt-2 opacity-60">
              No hay evaluaciones programadas que coincidan con estos filtros.
            </p>
          </div>
        ) : (
          <div className="space-y-6 pt-2 pb-16">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
              {filteredEvaluations.map((evaluation) => (
                <EvaluationCard
                  key={evaluation.id}
                  evaluation={evaluation}
                  onClick={() => openDetailEvaluation(evaluation.id)}
                  onDelete={() => openDeleteEvaluation(evaluation.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <EvaluationModal />
      <DeleteEvaluationModal />
      <EvaluationDetailSheet />
    </div>
  );
};