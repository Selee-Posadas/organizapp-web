import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router";
import { Search, Plus } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { BrutalInput } from "@/components/custom/BrutalInput";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import { useCareers } from "@/university/hooks/useCareers";
import type { Career } from "@/university/domain/entities/career.entity";
import { useEvaluations } from "@/university/hooks/useEvaluations";
import { EvaluationCard } from "./components/EvaluationCard";
import { NewEvaluationModal } from "./components/NewEvaluationModal";
import { EditEvaluationModal } from "./components/EditEvaluationModal";
import { DeleteEvaluationModal } from "./components/DeleteEvaluationModal";

export const EvaluationsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openNewEvaluation, openEditEvaluation, openDeleteEvaluation } =
    useUniversityStore();

  const currentCareerId = searchParams.get("careerId") || "ALL";
  const currentType = searchParams.get("type") || "ALL";
  const currentEnrollmentId = searchParams.get("enrollmentId") || "all";
  const currentName = searchParams.get("name") || "";

  const [searchTerm, setSearchTerm] = useState(currentName);
  const { data: careers = [] } = useCareers();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });
  const {
    evaluations = [],
    meta = { totalItems: 0, totalPages: 1, currentPage: 1, limit: 10 },
    isLoading,
  } = useEvaluations();

  const availableEnrollments = useMemo(() => {
    if (currentCareerId === "ALL" || currentCareerId === "all") {
      return enrollments;
    }
    const career = careers.find((c: Career) => c.id === currentCareerId);
    if (!career) return enrollments;
    return enrollments.filter((e) => e.careerName === career.name);
  }, [enrollments, careers, currentCareerId]);


  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const currentNameParam = searchParams.get("name") || "";
      if (currentNameParam !== searchTerm) {
        const newParams = new URLSearchParams(searchParams);
        if (searchTerm) {
          newParams.set("name", searchTerm);
        } else {
          newParams.delete("name");
        }
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, searchParams, setSearchParams]);

  const handleSelectCareer = (careerId: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("enrollmentId");
    if (careerId === "ALL" || careerId === "all") {
      newParams.delete("careerId");
    } else {
      newParams.set("careerId", careerId);
    }
    setSearchParams(newParams);
  };

  const handleSelectType = (typeId: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (typeId === "ALL" || typeId === "all") {
      newParams.delete("type");
    } else {
      newParams.set("type", typeId);
    }
    setSearchParams(newParams);
  };

  const handleSelectSubject = (enrollmentId: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("page");
    if (enrollmentId === "all" || enrollmentId === "ALL") {
      newParams.delete("enrollmentId");
    } else {
      newParams.set("enrollmentId", enrollmentId);
    }
    setSearchParams(newParams);
  };

  const handleResetAllFilters = () => {
    setSearchTerm("");
    setSearchParams(new URLSearchParams());
  };


  return (
    <div className="space-y-6 pb-12 bg-[var(--color-bg)] min-h-screen text-black">
      <CustomHeader
        title="Fechas importantes"
        description="Administra tus fechas importantes de examen y entrega de trabajos"
        colorHeader="accent-quarter"
        icon={<Plus size={16} />}
        buttonAction={openNewEvaluation}
        colorButton="accent-secondary"
      />

      <div className="px-6 md:px-12 space-y-6">
        <div className="space-y-4">
          <BrutalInput
            placeholder="Buscar examenes por nombre..."
            icon={Search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            containerClassName="mb-0 max-w-lg pb-4 pt-6"
          />

          {!isLoading && (
            <div className="bg-(--color-bg) border-4 border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-black uppercase tracking-wider text-xs bg-(--accent-mint) px-2.5 py-1 border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    Filtros
                  </span>
                  <span className="text-xs font-bold opacity-75">
                    Filtra por carrera, materia o tipo de examen
                  </span>
                </div>
                {(currentCareerId !== "ALL" ||
                  currentEnrollmentId !== "all" ||
                  currentType !== "ALL" ||
                  searchTerm !== "") && (
                  <button
                    onClick={handleResetAllFilters}
                    className="text-xs font-black uppercase px-3 py-1.5 bg-white hover:bg-(--accent-quarter) border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
                  >
                    Limpiar Filtros (Ver Todos)
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-black/80 block">
                    1. Carrera
                  </label>
                  <select
                    value={currentCareerId}
                    onChange={(e) => handleSelectCareer(e.target.value)}
                    className="w-full bg-white border-2 border-black p-2.5 rounded font-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] outline-none cursor-pointer hover:bg-black/5 transition-colors"
                  >
                    <option value="ALL">🎓 Todas las Carreras</option>
                    {careers.map((c: Career) => (
                      <option key={c.id} value={c.id}>

                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-black/80 block">
                    2. Materia
                  </label>
                  <select
                    value={currentEnrollmentId}
                    onChange={(e) => handleSelectSubject(e.target.value)}
                    className="w-full bg-white border-2 border-black p-2.5 rounded font-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] outline-none cursor-pointer hover:bg-black/5 transition-colors"
                  >
                    <option value="all">📚 Todas las Materias</option>
                    {availableEnrollments.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.subjectName || "Materia"}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-black/80 block">
                    3. Tipo de Examen
                  </label>
                  <select
                    value={currentType}
                    onChange={(e) => handleSelectType(e.target.value)}
                    className="w-full bg-white border-2 border-black p-2.5 rounded font-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] outline-none cursor-pointer hover:bg-black/5 transition-colors"
                  >
                    <option value="ALL"> Todos los Tipos</option>
                    <option value="PARTIAL"> Examen Parcial</option>
                    <option value="TP"> Trabajo Práctico</option>
                    <option value="FINAL"> Examen Final</option>
                    <option value="PROJECT"> Proyecto</option>
                    <option value="CHALLENGE"> Desafío</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {isLoading ? (
          <CustomSpinner />
        ) : evaluations.length === 0 ? (
          <div className="border-4 border-black p-8 bg-white text-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-lg">
            <p className="font-black uppercase text-xl">Sin Fechas importantes</p>
            <p className="text-xs font-bold mt-1 opacity-60">
              No se encontraron fechas de examen con ese criterio de búsqueda.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {evaluations.map((evaluation) => (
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


      <NewEvaluationModal />
      <EditEvaluationModal />
      <DeleteEvaluationModal />
    </div>
  );
};

export { EvaluationsPage as EvaluationPage };