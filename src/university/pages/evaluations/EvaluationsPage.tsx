import { useState, useMemo } from "react";
import { useSearchParams } from "react-router";
import { Plus, Filter } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { BrutalInput } from "@/components/custom/BrutalInput";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEvaluations } from "@/university/hooks/useEvaluations";
import { EvaluationCard } from "./components/EvaluationCard";
import { EvaluationModal } from "./components/EvaluationModal";
import { DeleteEvaluationModal } from "./components/DeleteEvaluationModal";

export const EvaluationsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openNewEvaluation, openEditEvaluation, openDeleteEvaluation } = useUniversityStore();

  const currentType = searchParams.get("type") || "ALL";
  const currentStatus = searchParams.get("status") || "ALL";
  const currentName = searchParams.get("name") || "";

  const [searchTerm, setSearchTerm] = useState(currentName);

  const { data, isLoading } = useEvaluations({
    type: currentType,
    status: currentStatus,
  });

  const evaluations = data;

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
    if (value === "ALL" || value === "") {
      searchParams.delete(key);
    } else {
      searchParams.set(key, value);
    }
    setSearchParams(searchParams);
  };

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
        
        {/* 🎛️ BARRA DE FILTROS RESTAURADA */}
        <section className="flex flex-col md:flex-row gap-4 p-4 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center gap-2 md:border-r-4 md:border-black md:pr-4">
            <Filter className="w-5 h-5 text-black" />
            <span className="font-black uppercase text-xs">Filtros</span>
          </div>
          
          <div className="flex-1 flex flex-col sm:flex-row gap-3">
            {/* Input de Búsqueda */}
            <div className="flex-1">
              <BrutalInput
                placeholder="Buscar por materia o tema..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                // Actualiza la URL cuando terminás de escribir y sacás el foco
                onBlur={() => handleFilterChange("name", searchTerm)} 
              />
            </div>

            {/* Select de Tipo */}
            <select
              value={currentType}
              onChange={(e) => handleFilterChange("type", e.target.value)}
              className="border-3 border-black p-2.5 font-bold text-xs uppercase bg-amber-50 outline-none cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              <option value="ALL">Cualquier Tipo</option>
              <option value="PARTIAL">Parciales</option>
              <option value="FINAL">Finales</option>
              <option value="TP">Trabajos Prácticos</option>
              <option value="PROJECT">Proyectos</option>
              <option value="CHALLENGE">Desafíos</option>
            </select>

            {/* Select de Estado */}
            <select
              value={currentStatus}
              onChange={(e) => handleFilterChange("status", e.target.value)}
              className="border-3 border-black p-2.5 font-bold text-xs uppercase bg-sky-50 outline-none cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              <option value="ALL">Cualquier Estado</option>
              <option value="PENDING">⏳ Pendientes</option>
              <option value="PASSED">✅ Aprobados</option>
              <option value="FAILED">❌ Desaprobados</option>
            </select>
          </div>
        </section>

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
            {/* 🌟 LA GRILLA FLUIDA QUE NO SE APLASTA */}
            <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
              {filteredEvaluations.map((evaluation) => (
                <EvaluationCard
                  key={evaluation.id}
                  evaluation={evaluation}
                  onClick={() => openEditEvaluation(evaluation.id)}
                  onDelete={() => openDeleteEvaluation(evaluation.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <EvaluationModal />
      <DeleteEvaluationModal />
    </div>
  );
};