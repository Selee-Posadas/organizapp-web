import type { Enrollment } from "@/university/domain/entities/enrollment.entity";
import { useSubjectsByCareer } from "@/university/hooks/useSubjects";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router";

export const ProgressWidget = ({ enrollments }: { enrollments: Enrollment[] }) => {
  const navigate = useNavigate();

  const careerId = enrollments.length > 0 ? enrollments[0].careerId : undefined;

  const { data: subjects = [], isLoading: isLoadingSubjects } = useSubjectsByCareer(
    careerId as string
  );
  
  
  const approved = enrollments.filter(e => e.isApproved()).length;
  const total = subjects.length;
  const percentage = total > 0 ? Math.round((approved / total) * 100) : 0;

  return (
    <div 
      onClick={() => navigate("/university/careers")}
      className="text-black cursor-pointer hover:opacity-80 transition-opacity"
      title="Ir a Carreras y Plan de Estudio"
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-black uppercase text-[10px] opacity-60 text-black">Carrera Completada</h3>
        <span className="text-[9px] font-bold uppercase underline">Ver progreso →</span>
      </div>

      <div className="flex items-center gap-4">
        {/* Mostramos un spinner si está cargando, o el porcentaje real */}
        {isLoadingSubjects ? (
          <Loader2 className="w-8 h-8 animate-spin" />
        ) : (
          <span className="text-4xl font-black italic">{percentage}%</span>
        )}

        <div className="flex-1 h-6 border-4 border-black bg-white overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] relative">
          {/* Barra de progreso */}
          <div 
            className="h-full bg-[var(--accent-mint)] border-r-4 border-black transition-all duration-1000" 
            style={{ width: `${percentage}%` }} 
          />
        </div>
      </div>

    </div>
  );
};